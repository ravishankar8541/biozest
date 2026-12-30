import { defaultGallery, type Photo } from "./gallery";
import { cacheLife, cacheTag } from "next/cache";
import { getDb } from "./mongo";
import { defaultCertificates, defaultFaqs, defaultHero, defaultBanners, defaultProductPage, defaultHighlights, defaultSettings, homeDefaults, homeSectionOrder, type HomeKey, defaultTestimonials, defaultMolecules } from "./defaults";
import { divisionFor, staticCategories, staticGroups, type ProductGroup } from "../app/products/data";
import { specialProducts } from "./specialProducts";
import catalogue from "../app/products/catalogue.json";
import { defaultBlogs } from "./blogDefaults";
import { compositionsOf } from "./molecule";
import { normalizeProduct, slugify } from "./schema";
import { moleculeInfo } from "./moleculeInfo";

export type Doc = Record<string, unknown> & { id: string };

async function load(name: string) {
  const db = await getDb();
  if (!(await db.collection("meta").findOne({ _id: `seeded:${name}` } as never))) return null;
  const rows = await db.collection(name).find({}).sort({ order: 1, _id: 1 }).toArray();
  if (name === "blogs" && !rows.length && !(await db.collection("meta").findOne({ _id: "starter-blogs" } as never))) return null;
  return rows.map(({ _id, ...r }) => ({ ...r, id: String(_id) })) as Doc[];
}

async function safe<T>(name: string, fallback: T[]): Promise<T[]> {
  try { return ((await load(name)) as T[] | null) ?? fallback; } catch { return fallback; }
}

export async function getGallery() {
  "use cache";
  cacheTag("gallery"); cacheLife("minutes");
  const rows = await safe<Photo>("gallery", defaultGallery);
  return rows.filter(photo => !photo.hidden);
}

export async function getFaqs() {
  "use cache";
  cacheTag("faqs"); cacheLife("minutes");
  return safe("faqs", defaultFaqs);
}

export async function getTestimonials() {
  "use cache";
  cacheTag("testimonials"); cacheLife("minutes");
  return safe("testimonials", defaultTestimonials);
}

export async function getCertificates() {
  "use cache";
  cacheTag("certificates"); cacheLife("minutes");
  return safe("certificates", defaultCertificates);
}

export async function getMolecules() {
  "use cache";
  cacheTag("molecules"); cacheLife("minutes");
  // the admin's list, plus the composition of every product, without repeats
  const [rows, products] = await Promise.all([safe<{ name: string }>("molecules", defaultMolecules), getAllProducts()]);
  const names = new Map<string, string>();
  for (const name of [...rows.map(r => r.name.trim()), ...products.flatMap(p => compositionsOf(p.specs))]) {
    const key = slugify(name);
    if (key && !names.has(key)) names.set(key, name);
  }
  return [...names.values()].sort((a, b) => a.localeCompare(b));
}

export type Molecule = {
  name: string; image?: string; overview?: string; background?: string; uses?: string; administration?: string;
  sideEffects?: string; warnings?: string; precautions?: string; tips?: string;
  faqs?: { question: string; answer: string }[]; references?: string[][];
};

// One molecule's page: its text from the admin and the products that contain it.
export async function getMolecule(slug: string) {
  "use cache";
  cacheTag("molecules", "products"); cacheLife("minutes");
  const name = (await getMolecules()).find(m => slugify(m) === slug);
  if (!name) return null;
  const [rows, all] = await Promise.all([safe<Molecule>("molecules", defaultMolecules), getAllProducts()]);
  // built-in text first; whatever is filled in the admin replaces it
  const saved = Object.entries(rows.find(r => slugify(r.name) === slug) ?? {}).filter(([, v]) => Array.isArray(v) ? v.length : v);
  const info: Molecule = { ...moleculeInfo[slug], ...Object.fromEntries(saved), name };
  const products = all.filter(p => compositionsOf(p.specs).some(c =>
    slugify(c) === slug || c.split(" + ").some(part => slugify(part) === slug)
  ));
  return { info, products };
}

export async function getBlogs() {
  "use cache";
  cacheTag("blogs"); cacheLife("minutes");
  const rows = await safe<Doc>("blogs", defaultBlogs.map(b => ({ ...b, id: b.slug })));
  // newest date first; on the same date, the one added last comes first (database ids grow with time)
  const time = (b: Doc) => Date.parse(String(b.date)) || 0;
  const added = (b: Doc) => (/^[0-9a-f]{24}$/.test(b.id) ? b.id : "");
  return rows.filter(b => b.published !== false)
    .sort((a, b) => time(b) - time(a) || added(b).localeCompare(added(a)));
}

export async function getBlog(slug: string) {
  return (await getBlogs()).find(b => b.slug === slug);
}

async function singleton(key: string) {
  try {
    const db = await getDb();
    const d = await db.collection("content").findOne({ _id: key } as never);
    if (!d) return null;
    const { _id, ...rest } = d as Record<string, unknown>;
    return rest;
  } catch { return null; }
}

export async function getHero() {
  "use cache";
  cacheTag("content:hero"); cacheLife("minutes");
  return { ...defaultHero, ...(await singleton("hero")) } as typeof defaultHero;
}

export async function getHighlights() {
  "use cache";
  cacheTag("content:highlights"); cacheLife("minutes");
  const d = (await singleton("highlights")) as typeof defaultHighlights | null;
  return d?.items?.length ? d.items : defaultHighlights.items;
}

export async function getSettings() {
  "use cache";
  cacheTag("content:settings"); cacheLife("minutes");
  const d = ((await singleton("settings")) ?? {}) as Record<string, unknown>;
  const out: Record<string, unknown> = { ...defaultSettings };
  for (const k of Object.keys(defaultSettings)) if (typeof d[k] === "string" && d[k]) out[k] = d[k];
  return out as typeof defaultSettings;
}

type Category = { slug: string; label: string; group: string };

function buildGroups(cats: Category[]): ProductGroup[] {
  const groups: ProductGroup[] = staticGroups.map(g => ({ ...g, items: [] as Category[] }));
  for (const c of cats) (groups.find(g => g.slug === c.group) ?? groups.find(g => g.slug === divisionFor(c.label))!).items.push(c);
  return groups;
}

export async function getGroups() {
  "use cache";
  cacheTag("categories"); cacheLife("minutes");
  const cats = await safe<Category>("categories", staticCategories);
  return buildGroups(cats);
}

export async function getCategory(slug: string) {
  const groups = await getGroups();
  for (const g of groups) {
    const category = g.items.find(c => c.slug === slug);
    if (category) return { category, group: g };
  }
  return undefined;
}

export type Product = {
  slug: string; name: string; image: string; images: string[]; specs: string[][]; description: string;
  mrp?: string; availability?: string; keyBenefits?: string; uses?: string; goodToKnow?: string; allergen?: string;
  directions?: string; sideEffects?: string; safety?: string; storage?: string;
  faqs?: { question: string; answer: string }[];
};

// Address of each product inside its category; repeated names get -2, -3…
function withSlugs<T extends { name: string; category?: string }>(rows: T[]) {
  const used = new Map<string, number>();
  return rows.map(r => {
    const base = slugify(r.name ?? "") || "product";
    const key = (r.category ?? "") + "/" + base;
    const n = (used.get(key) ?? 0) + 1;
    used.set(key, n);
    return { ...r, slug: n > 1 ? `${base}-${n}` : base };
  });
}

export async function getProducts(slug: string): Promise<Product[]> {
  "use cache";
  cacheTag("products"); cacheLife("minutes");
  try {
    const rows = await load("products");
    if (rows) return withSlugs(rows.filter(r => r.category === slug) as (Doc & { name: string })[]).map(r => {
      const images = (Array.isArray(r.images) && r.images.length ? r.images : r.image ? [r.image] : []) as string[];
      return normalizeProduct({ ...r, images });
    }) as unknown as Product[];
  } catch { /* fall through to built-in data */ }
  const p = Object.hasOwn(catalogue, slug) ? catalogue[slug as keyof typeof catalogue] : undefined;
  const special = specialProducts.filter(x => x.category === slug);
  if (special.length) return withSlugs(special);
  return p ? withSlugs([{ name: p.name, image: p.src, images: [p.src], specs: p.specs, description: p.description }]) : [];
}


// Every product with its category, for the site search.
export async function getAllProducts() {
  "use cache";
  cacheTag("products"); cacheLife("minutes");
  type Row = { category: string; name: string; availability?: string; image?: string; images?: string[]; specs?: string[][] };
  let rows: Row[] | null = null;
  try { rows = (await load("products")) as unknown as Row[] | null; } catch { /* built-in data below */ }
  rows ??= [
    ...specialProducts,
    ...Object.entries(catalogue)
      .filter(([category]) => !specialProducts.some(p => p.category === category))
      .map(([category, p]) => ({ category, name: p.name, image: p.src, specs: p.specs })),
  ];
  return withSlugs(rows).map(r => ({ slug: r.slug, category: r.category, name: r.name, availability: r.availability, image: r.images?.[0] || r.image || "", specs: r.specs ?? [] }));
}

// Text / pictures of one home page section: what was saved in the admin, with the built-in value for anything left empty.
export async function getSection<K extends HomeKey>(key: K): Promise<(typeof homeDefaults)[K]> {
  "use cache";
  cacheTag(`content:${key}`); cacheLife("minutes");
  const base = homeDefaults[key] as Record<string, unknown>;
  const d = ((await singleton(key)) ?? {}) as Record<string, unknown>;
  const out: Record<string, unknown> = { ...base };
  for (const k of Object.keys(base)) {
    const v = d[k];
    if (v === undefined || v === "" || (Array.isArray(v) && v.length === 0)) continue;
    out[k] = v;
  }
  return out as (typeof homeDefaults)[K];
}

export async function getHomeLayout() {
  "use cache";
  cacheTag("content:homeLayout"); cacheLife("minutes");
  const d = ((await singleton("homeLayout")) ?? {}) as { order?: string[]; hidden?: string[] };
  const known = new Set(homeSectionOrder);
  const order = (d.order ?? []).filter(k => known.has(k));
  for (const k of homeSectionOrder) if (!order.includes(k)) order.push(k);
  return { order, hidden: (d.hidden ?? []).filter(k => known.has(k)) };
}

export async function getBanners() {
  "use cache";
  cacheTag("content:banners"); cacheLife("minutes");
  const d = ((await singleton("banners")) ?? {}) as Record<string, unknown>;
  const out: Record<string, unknown> = { ...defaultBanners };
  for (const k of Object.keys(defaultBanners)) if (typeof d[k] === "string" && d[k]) out[k] = d[k];
  return out as typeof defaultBanners;
}

export async function getProductPage() {
  "use cache";
  cacheTag("content:productPage"); cacheLife("minutes");
  const d = ((await singleton("productPage")) ?? {}) as Partial<typeof defaultProductPage>;
  return {
    sourcedFrom: d.sourcedFrom || defaultProductPage.sourcedFrom,
    priceNote: d.priceNote || defaultProductPage.priceNote,
    why: d.why?.length ? d.why : defaultProductPage.why,
    delivery: d.delivery || defaultProductPage.delivery,
    disclaimer: d.disclaimer || defaultProductPage.disclaimer,
  };
}
