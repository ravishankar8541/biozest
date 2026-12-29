import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { getDb } from "@/lib/mongo";
import { homeSectionOrder } from "@/lib/defaults";

const unauthorized = () => NextResponse.json({ error: "Unauthorized" }, { status: 401 });

async function read() {
  const db = await getDb();
  const d = (await db.collection("content").findOne({ _id: "homeLayout" } as never)) as { order?: string[]; hidden?: string[] } | null;
  const order = (d?.order ?? []).filter(k => homeSectionOrder.includes(k));
  for (const k of homeSectionOrder) if (!order.includes(k)) order.push(k);
  return { order, hidden: (d?.hidden ?? []).filter(k => homeSectionOrder.includes(k)) };
}

export async function GET() {
  if (!(await isAdmin())) return unauthorized();
  return NextResponse.json(await read());
}

export async function PUT(req: Request) {
  if (!(await isAdmin())) return unauthorized();
  const b = await req.json().catch(() => ({}));
  const list = (v: unknown) => (Array.isArray(v) ? v.filter((k): k is string => typeof k === "string" && homeSectionOrder.includes(k)) : []);
  const order = [...new Set(list(b.order))];
  for (const k of homeSectionOrder) if (!order.includes(k)) order.push(k);
  const hidden = [...new Set(list(b.hidden))];
  const db = await getDb();
  await db.collection("content").updateOne({ _id: "homeLayout" } as never, { $set: { order, hidden } }, { upsert: true });
  revalidateTag("content:homeLayout", { expire: 0 });
  return NextResponse.json({ order, hidden });
}
