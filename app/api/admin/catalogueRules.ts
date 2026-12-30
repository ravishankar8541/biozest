// Checks that keep every product and category reachable on the website.
// Each one returns the message to show the admin, or nothing when the change is fine.
import type { Db } from "mongodb";
import { divisionOf, groupOptions, mainCategory, mainDivision } from "@/lib/schema";
import { ensureSeeded } from "@/lib/seed";

type Doc = Record<string, unknown>;

/** A product without an existing category has no page and is not listed anywhere. */
export async function checkProduct(db: Db, doc: Doc) {
  await ensureSeeded("categories");
  const categories = db.collection("categories");
  // a division picked directly: make its category if this is the first product in it
  const division = groupOptions.find(g => g.value === mainDivision(doc.category));
  if (division) {
    const slug = mainCategory(division.value);
    await categories.updateOne({ slug }, { $setOnInsert: { slug, label: division.label, group: division.value, intro: "", more: "", order: 0 } }, { upsert: true });
    doc.category = slug;
    return;
  }
  if (!doc.category || !(await categories.findOne({ slug: doc.category }))) {
    return "Choose a category for this product";
  }
}

/** Also fills in the division, so what the admin shows is what the website does. */
export function checkCategory(doc: Doc) {
  doc.group = divisionOf(doc.group, doc.label);
  const division = groupOptions.find(g => g.value === doc.slug);
  // a category with a division's address would replace that division's page
  if (division) return `“/products/${division.value}” is already the ${division.label} page. Use a different category name or web address.`;
}

/** Deleting a category that still has products would take those products off the website. */
export async function categoryInUse(db: Db, slug: unknown) {
  await ensureSeeded("products");
  const used = slug ? await db.collection("products").countDocuments({ category: slug }) : 0;
  if (used) return `This category still has ${used} ${used === 1 ? "product" : "products"}. Move or delete ${used === 1 ? "it" : "them"} first.`;
}

/** Products remember their category by its web address, so they follow when it changes. */
export async function moveProducts(db: Db, from: unknown, to: unknown) {
  if (!from || from === to) return false;
  await ensureSeeded("products");
  await db.collection("products").updateMany({ category: from }, { $set: { category: to } });
  return true;
}
