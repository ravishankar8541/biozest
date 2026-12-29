import { defaultGallery } from "./gallery";
import { getDb } from "./mongo";
import { defaultCertificates, defaultFaqs, defaultMolecules, defaultTestimonials } from "./defaults";
import { defaultBlogs } from "./blogDefaults";
import { staticCategories } from "../app/products/data";
import { specialProducts } from "./specialProducts";
import catalogue from "../app/products/catalogue.json";

function rowsFor(name: string): Record<string, unknown>[] {
  switch (name) {
    case "blogs": return defaultBlogs.map(b => ({ ...b })).reverse();
    case "gallery": return defaultGallery;
    case "faqs": return defaultFaqs.map((x, i) => ({ ...x, order: i }));
    case "testimonials": return defaultTestimonials.map((x, i) => ({ ...x, order: i }));
    case "certificates": return defaultCertificates.map((x, i) => ({ ...x, order: i }));
    case "molecules": return defaultMolecules.map(x => ({ ...x, order: 0 }));
    case "categories": return staticCategories.map((c, i) => ({ ...c, order: i }));
    case "products": return [
      ...specialProducts,
      ...Object.entries(catalogue).map(([category, p], i) => ({
        category, name: p.name, image: p.src, images: [p.src], specs: p.specs, description: p.description, order: i,
      })),
    ];
    default: return [];
  }
}

// Copies the built-in content into MongoDB the first time a collection is opened in the admin.
export async function ensureSeeded(name: string) {
  const db = await getDb();
  const meta = db.collection("meta");
  if (await meta.findOne({ _id: `seeded:${name}` } as never)) {
    // one-time: products that used to be hard-coded pages are added to an already seeded database
    if (name === "products" && !(await meta.findOne({ _id: "special-products" } as never))) {
      for (const p of specialProducts) {
        if (!(await db.collection("products").findOne({ category: p.category, name: p.name }))) await db.collection("products").insertOne({ ...p });
      }
      await meta.updateOne({ _id: "special-products" } as never, { $set: { at: new Date() } }, { upsert: true });
    }
    // one-time: starter articles are added to an already seeded database
    if (name === "blogs" && !(await meta.findOne({ _id: "starter-blogs" } as never))) {
      for (const b of [...defaultBlogs].reverse()) {
        if (!(await db.collection("blogs").findOne({ slug: b.slug }))) await db.collection("blogs").insertOne({ ...b });
      }
      await meta.updateOne({ _id: "starter-blogs" } as never, { $set: { at: new Date() } }, { upsert: true });
    }
    return;
  }
  const rows = rowsFor(name);
  if (rows.length) await db.collection(name).insertMany(rows);
  if (name === "products") await meta.updateOne({ _id: "special-products" } as never, { $set: { at: new Date() } }, { upsert: true });
  if (name === "blogs") await meta.updateOne({ _id: "starter-blogs" } as never, { $set: { at: new Date() } }, { upsert: true });
  await meta.updateOne({ _id: `seeded:${name}` } as never, { $set: { at: new Date() } }, { upsert: true });
}
