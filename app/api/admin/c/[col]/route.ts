import { checkCategory, checkProduct } from "@/app/api/admin/catalogueRules";
import { withDatabaseErrors } from "@/app/api/admin/databaseErrors";
import { validPhoto } from "@/lib/gallery";
import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { getDb } from "@/lib/mongo";
import { clean, collections, divisionOf, normalizeProduct, slugify } from "@/lib/schema";
import { ensureSeeded } from "@/lib/seed";

type Ctx = { params: Promise<{ col: string }> };
const def = (k: string) => collections.find(c => c.key === k);
const unauthorized = () => NextResponse.json({ error: "Unauthorized" }, { status: 401 });

async function handleGET(_req: Request, { params }: Ctx) {
  if (!(await isAdmin())) return unauthorized();
  const d = def((await params).col);
  if (!d) return NextResponse.json({ error: "Unknown" }, { status: 404 });
  await ensureSeeded(d.key);
  const db = await getDb();
  const sort = d.key === "enquiries" ? { received: -1 } : { order: 1, _id: 1 };
  const cursor = db.collection(d.key).find({}).sort(sort as never);
  if (!["products", "categories", "molecules"].includes(d.key)) cursor.limit(1000);
  const rows = await cursor.toArray();
  // categories are shown with the division the website actually lists them under
  return NextResponse.json(rows.map(({ _id, ...r }) => ({ ...r, ...(d.key === "categories" && { group: divisionOf(r.group, r.label) }), id: String(_id) })));
}

async function handlePOST(req: Request, { params }: Ctx) {
  if (!(await isAdmin())) return unauthorized();
  const d = def((await params).col);
  if (!d || d.readOnly) return NextResponse.json({ error: "Not allowed" }, { status: 400 });
  await ensureSeeded(d.key);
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
    if (await db.collection(d.key).findOne({ name: doc.name }, { collation: { locale: "en", strength: 2 } })) {
      return NextResponse.json({ error: "This molecule is already in the list" }, { status: 409 });
    }
  }
  if (d.slugFrom && (await db.collection(d.key).findOne({ slug: doc.slug }))) {
    return NextResponse.json({ error: "This web address already exists" }, { status: 409 });
  }
  if (!("order" in doc)) doc.order = 0;
  const r = await db.collection(d.key).insertOne(doc);
  revalidateTag(d.key, { expire: 0 });
  if (d.key === "products") revalidateTag("categories", { expire: 0 }); // saving can add a division's category
  return NextResponse.json({ ...doc, id: String(r.insertedId) });
}

export const GET = withDatabaseErrors(handleGET);
export const POST = withDatabaseErrors(handlePOST);
