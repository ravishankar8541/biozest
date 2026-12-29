import { NextResponse } from "next/server";
import { checkLogin, COOKIE, cookieOptions, makeToken } from "@/lib/auth";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || !(await checkLogin(String(body.username ?? ""), String(body.password ?? "")))) {
    await new Promise(r => setTimeout(r, 600));
    return NextResponse.json({ error: "Wrong username or password" }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, makeToken(), cookieOptions);
  return res;
}
