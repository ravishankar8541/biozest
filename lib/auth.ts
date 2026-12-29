import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { getDb } from "./mongo";
import { cookies } from "next/headers";

export const COOKIE = "bz_admin";
const MAX_AGE = 60 * 60 * 24 * 7;

const secret = () => process.env.ADMIN_SESSION_SECRET || "";
const sign = (v: string) => createHmac("sha256", secret()).update(v).digest("hex");

export function makeToken() {
  const exp = String(Date.now() + MAX_AGE * 1000);
  return `${exp}.${sign(exp)}`;
}

function valid(token?: string) {
  if (!token || !secret()) return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const a = Buffer.from(sig), b = Buffer.from(sign(exp));
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function isAdmin() {
  return valid((await cookies()).get(COOKIE)?.value);
}

export const cookieOptions = { httpOnly: true, sameSite: "lax" as const, secure: process.env.NODE_ENV === "production", path: "/", maxAge: MAX_AGE };

const eq = (x: string, y: string) => x.length === y.length && timingSafeEqual(Buffer.from(x), Buffer.from(y));

type Creds = { username: string; salt: string; hash: string };

// A password changed in the admin panel is kept (hashed) in MongoDB and wins over the .env values.
async function savedCreds() {
  try {
    const db = await getDb();
    return (await db.collection("admin").findOne({ _id: "login" } as never)) as unknown as Creds | null;
  } catch { return null; }
}

const hash = (pass: string, salt: string) => scryptSync(pass, salt, 64).toString("hex");

export async function checkLogin(user: string, pass: string) {
  const saved = await savedCreds();
  if (saved) return eq(user, saved.username) && eq(hash(pass, saved.salt), saved.hash);
  const u = process.env.ADMIN_USERNAME, p = process.env.ADMIN_PASSWORD;
  if (!u || !p) return false;
  return eq(user, u) && eq(pass, p);
}

export async function currentUsername() {
  return (await savedCreds())?.username ?? process.env.ADMIN_USERNAME ?? "";
}

export async function saveCredentials(username: string, pass: string) {
  const salt = randomBytes(16).toString("hex");
  const db = await getDb();
  await db.collection("admin").updateOne({ _id: "login" } as never, { $set: { username, salt, hash: hash(pass, salt) } }, { upsert: true });
}
