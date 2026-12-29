import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";

export async function GET() {
  return (await isAdmin()) ? NextResponse.json({ ok: true }) : NextResponse.json({ ok: false }, { status: 401 });
}
