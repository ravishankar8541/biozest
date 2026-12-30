import { categoryInUse, checkCategory, checkProduct, moveProducts } from "@/app/api/admin/catalogueRules";
import { withDatabaseErrors } from "@/app/api/admin/databaseErrors";
import { validPhoto } from "@/lib/gallery";
import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { ObjectId } from "mongodb";
import { isAdmin } from "@/lib/auth";
import { getDb } from "@/lib/mongo";
import { clean, collections, normalizeProduct, slugify } from "@/lib/schema";

type Ctx = { params: Promise<{ col: string; id: string }> };
const unauthorized = () => NextResponse.json({ error: "Unauthorized" }, { status: 401 });

async function handlePUT(req: Request, { params }: Ctx) {
  if (!(await isAdmin())) return unauthorized();
  const { col, id } = await params;
  const d = collections.find(c => c.key === col);
  if (!d || d.readOnly || !ObjectId.isValid(id)) return NextResponse.json({ error: "Not allowed" }, { status: 400 });
  const doc = clean(d.fields, await req.json().catch(() => ({})));
  if (d.key === "gallery" && !validPhoto(doc)) return NextResponse.json({ error: "Upload a photo and choose a category" }, { status: 400 });
  if (d.slugFrom) doc.slug = slugify(String(doc.slug || doc[d.slugFrom] || "")) || `item-${Date.now()}`;
  if (d.key === "products") Object.assign(doc, normalizeProduct(doc));
  if (!doc[d.title]) return NextResponse.json({ error: "Please fill in the main field" }, { status: 400 });
  const db = await getDb();
  const problem = d.key === "products" ? await checkProduct(db, doc) : d.key === "categories" ? checkCategory(doc) : undefined;
  if (problem) return NextResponse.json({ error: problem }, { status: 400 });
  if (d.key === "molecules") {
    doc.name = String(doc.name).trim();
    if (await db.collection(d.key).findOne({ name: doc.name, _id: { $ne: new ObjectId(id) } }, { collation: { locale: "en", strength: 2 } })) {
      return NextResponse.json({ error: "This molecule is already in the list" }, { status: 409 });
    }
  }
  if (d.slugFrom && (await db.collection(d.key).findOne({ slug: doc.slug, _id: { $ne: new ObjectId(id) } }))) {
    return NextResponse.json({ error: "This web address already exists" }, { status: 409 });
  }
  const before = d.key === "categories" ? await db.collection(d.key).findOne({ _id: new ObjectId(id) }) : null;
  const result = await db.collection(d.key).updateOne({ _id: new ObjectId(id) }, { $set: doc });
  if (!result.matchedCount) return NextResponse.json({ error: "Record no longer exists. Refresh the list." }, { status: 404 });
  if (before && await moveProducts(db, before.slug, doc.slug)) revalidateTag("products", { expire: 0 });
  revalidateTag(d.key, { expire: 0 });
  if (d.key === "products") revalidateTag("categories", { expire: 0 }); // saving can add a division's category
  return NextResponse.json({ ...doc, id });
}

async function handleDELETE(_req: Request, { params }: Ctx) {
  if (!(await isAdmin())) return unauthorized();
  const { col, id } = await params;
  const d = collections.find(c => c.key === col);
  if (!d || !ObjectId.isValid(id)) return NextResponse.json({ error: "Not allowed" }, { status: 400 });
  const db = await getDb();
  if (d.key === "categories") {
    const category = await db.collection(d.key).findOne({ _id: new ObjectId(id) });
    const problem = await categoryInUse(db, category?.slug);
    if (problem) return NextResponse.json({ error: problem }, { status: 409 });
  }
  await db.collection(d.key).deleteOne({ _id: new ObjectId(id) });
  revalidateTag(d.key, { expire: 0 });
  return NextResponse.json({ ok: true });
}

export const PUT = withDatabaseErrors(handlePUT);
export const DELETE = withDatabaseErrors(handleDELETE);
