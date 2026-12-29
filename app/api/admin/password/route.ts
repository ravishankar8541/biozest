import { NextResponse } from "next/server";
import { checkLogin, COOKIE, cookieOptions, currentUsername, isAdmin, makeToken, saveCredentials } from "@/lib/auth";

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ username: await currentUsername() });
}

export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  const current = String(b.current ?? "");
  const next = String(b.next ?? "");
  const username = String(b.username ?? "").trim() || (await currentUsername());
  if (!(await checkLogin(await currentUsername(), current))) {
    await new Promise(r => setTimeout(r, 600));
    return NextResponse.json({ error: "Current password is wrong" }, { status: 400 });
  }
  if (next.length < 8) return NextResponse.json({ error: "New password must be at least 8 characters" }, { status: 400 });
  if (username.length < 3 || username.length > 40) return NextResponse.json({ error: "Username must be 3–40 characters" }, { status: 400 });
  await saveCredentials(username, next);
  const res = NextResponse.json({ ok: true, username });
  res.cookies.set(COOKIE, makeToken(), cookieOptions);
  return res;
}
