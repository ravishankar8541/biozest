import { withDatabaseErrors } from "@/app/api/admin/databaseErrors";
import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { getDb } from "@/lib/mongo";
import { clean, singletons } from "@/lib/schema";
import { pageDefaults } from "@/lib/pageContent";
import { defaultBanners, defaultHero, defaultHighlights, defaultSettings, homeDefaults } from "@/lib/defaults";

type Ctx = { params: Promise<{ key: string }> };
const defaults: Record<string, unknown> = { hero: defaultHero, highlights: defaultHighlights, settings: defaultSettings, ...homeDefaults, banners: defaultBanners, ...pageDefaults };

async function handleGET(_req: Request, { params }: Ctx) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const key = (await params).key;
  if (!singletons.some(s => s.key === key)) return NextResponse.json({ error: "Unknown" }, { status: 404 });
  const db = await getDb();
  const d = (await db.collection("content").findOne({ _id: key } as never)) as Record<string, unknown> | null;
  const { _id, ...rest } = d ?? {};
  // the website shows the built-in value for an emptied field, so show that here too
  const saved = Object.fromEntries(Object.entries(rest).filter(([, v]) => v !== "" && !(Array.isArray(v) && !v.length)));
  return NextResponse.json({ ...(defaults[key] as object), ...saved });
}

async function handlePUT(req: Request, { params }: Ctx) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const key = (await params).key;
  const s = singletons.find(x => x.key === key);
  if (!s) return NextResponse.json({ error: "Unknown" }, { status: 404 });
  const doc = clean(s.fields, await req.json().catch(() => ({})));
  const db = await getDb();
  await db.collection("content").updateOne({ _id: key } as never, { $set: doc }, { upsert: true });
  revalidateTag(`content:${key}`, { expire: 0 });
  if (key === "divisions") revalidateTag("categories", { expire: 0 }); // division text is read with the categories
  return NextResponse.json(doc);
}

// "Reset to original": removes everything saved for this section.
async function handleDELETE(_req: Request, { params }: Ctx) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const key = (await params).key;
  if (!singletons.some(s => s.key === key)) return NextResponse.json({ error: "Unknown" }, { status: 404 });
  const db = await getDb();
  await db.collection("content").deleteOne({ _id: key } as never);
  revalidateTag(`content:${key}`, { expire: 0 });
  if (key === "divisions") revalidateTag("categories", { expire: 0 });
  return NextResponse.json({ ok: true });
}

export const GET = withDatabaseErrors(handleGET);
export const PUT = withDatabaseErrors(handlePUT);
export const DELETE = withDatabaseErrors(handleDELETE);
