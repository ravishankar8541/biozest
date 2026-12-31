export type ProductGroup = {
  slug: string;
  label: string;
  blurb: string;
  icon: string;
  image: string;
  items: ProductCategory[];
};
export type ProductCategory = { slug: string; label: string; group: string; image?: string; intro?: string; more?: string };

const raw: [label: string, slug: string][] = [
  ["Anti Cancer", "anti-cancer"],
  ["Anti Cancer Drugs", "anti-cancer-drugs"],
  ["Anti Cancer Injection", "anti-cancer-injection"],
  ["Anti Cancer Medicines", "anti-cancer-medicines"],
  ["Anti Cancer Products", "anti-cancer-products"],
  ["Anti Cancer Tablet And Injection", "anti-cancer-tablet-and-injection"],
  ["Anti Cancer Tablets", "anti-cancer-tablets"],
  ["Anti D Injection", "anti-d-injection"],
  ["Anti Fungal Medicine", "anti-fungal-medicine"],
  ["Anti HIV Medicines", "anti-hiv-medicines"],
  ["Anti Infective Injection", "anti-infective-injection"],
  ["Antibiotic", "antibiotic"],
  ["Antibiotic Injection", "antibiotic-injection"],
  ["Anticancer Injections", "anticancer-injections"],
  ["Antifungal", "antifungal"],
  ["Antifungal Drugs", "antifungal-drugs"],
  ["Antifungal Medicines", "antifungal-medicines"],
  ["Arteether Injection", "arteether-injection"],
  ["Azacitidine Injection", "azacitidine-injection"],
  ["Ceftazidime Injection", "ceftazidime-injection"],
  ["Crinone Vaginal Gel", "crinone-vaginal-gel"],
  ["Critical Care", "critical-care"],
  ["Critical Care Products", "critical-care-products"],
  ["Denosumab", "denosumab"],
  ["Diclofenac Diethylamine And Menthol Gel", "diclofenac-diethylamine-and-menthol-gel"],
  ["Doripenem Injection", "doripenem-injection"],
  ["Enoxaparin", "enoxaparin"],
  ["Enoxaparin Injection", "enoxaparin-injection"],
  ["Enoxaparin Sodium", "enoxaparin-sodium"],
  ["Erythropoietin Injection", "erythropoietin-injection"],
  ["Erythropoietin Medicine", "erythropoietin-medicine"],
  ["Erythropoitin Inj", "erythropoitin-inj"],
  ["Ferric Carboximaltose", "ferric-carboximaltose"],
  ["Fluconazole Injection", "fluconazole-injection"],
  ["Gemcitabain", "gemcitabain"],
  ["Glutathione Skin Whitening Injection", "glutathione-skin-whitening-injection"],
  ["Human Erythropoietin Injection", "human-erythropoietin-injection"],
  ["Injectables", "injectables"],
  ["Injection", "injection"],
  ["IVF", "ivf"],
  ["Meropenem + Tazobactum", "meropenem-tazobactum"],
  ["Meropenem 500 Mg", "meropenem-500-mg"],
  ["Meropenem Injection", "meropenem-injection"],
  ["Meropenem Injection And Piperacillin Tazobactam Injection", "meropenem-injection-and-piperacillin-tazobactam-injection"],
  ["Meropenem Injection For Hospitals", "meropenem-injection-for-hospitals"],
  ["Methylprednisolone Injection", "methylprednisolone-injection"],
  ["New Items", "new-items"],
  ["Pharma Injections", "pharma-injections"],
  ["Pharma Tablets", "pharma-tablets"],
  ["Pharmaceutical Capsules", "pharmaceutical-capsules"],
  ["Pharmaceutical Infusion", "pharmaceutical-infusion"],
  ["Pharmaceutical Injection", "pharmaceutical-injection"],
  ["Pharmaceutical Injection And Solution", "pharmaceutical-injection-and-solution"],
  ["Pharmaceutical Medicine And Injection", "pharmaceutical-medicine-and-injection"],
  ["Pharmaceutical Tablets", "pharmaceutical-tablets"],
  ["Pharmaceuticals Injectables And Anti Cancer Medicines", "pharmaceuticals-injectables-and-anti-cancer-medicines"],
  ["Posaconazole Group", "posaconazole-group"],
  ["Progesterone Capsules", "progesterone-capsules"],
  ["Streptokinase Injection", "streptokinase-injection"],
  ["Tablet", "tablet"],
  ["Teriparatide Injection", "teriparatide-injection"],
  ["Trastuzumab Injection", "trastuzumab-injection"],
  ["Vaginal Gel", "vaginal-gel"],
];

const defs = [
  { slug: "oncology", label: "Oncology Division", blurb: "Anti cancer injections, tablets and targeted therapies", icon: "🎗️", image: "/range-oncology.webp", test: /^(?!pharma).*(cancer|azacitidine|gemcitabain|trastuzumab)/i },
  { slug: "medical-devices", label: "Medical Devices", blurb: "Devices for hospital and patient care", icon: "🩺", image: "/vials.webp", test: /device/i },
  { slug: "rheumatology", label: "Rheumatology Division", blurb: "Bone, joint and inflammation care", icon: "🦴", image: "/range-pharma.webp", test: /denosumab|teriparatide|diclofenac|methylpred/i },
  { slug: "nephrology", label: "Nephrology Division", blurb: "Erythropoietin and kidney care support", icon: "💧", image: "/vials.webp", test: /erythropo/i },
  { slug: "hematology", label: "Hematology Division", blurb: "Anticoagulants, iron and blood care", icon: "🩸", image: "/vials.webp", test: /enoxaparin|ferric|anti d\b/i },
  { slug: "diabetes", label: "Diabetes Division", blurb: "Insulin and anti-diabetic medicines", icon: "🍬", image: "/range-pharma.webp", test: /diabet|insulin/i },
  { slug: "antibiotics", label: "Antibiotics Division", blurb: "Antibiotics, antifungals and anti-viral medicines", icon: "🧫", image: "/range-antibiotic.webp", test: /antibiotic|meropenem|ceftazidime|doripenem|infective|hiv|arteether|fungal|fluconazole|posaconazole/i },
  { slug: "cardiology", label: "Cardiology Division", blurb: "Heart and vascular medicines", icon: "❤️", image: "/vials.webp", test: /streptokinase|cardi/i },
  { slug: "vaccines", label: "Vaccines Division", blurb: "Vaccines and immunisation products", icon: "💉", image: "/vials.webp", test: /vaccine/i },
  { slug: "womens-health", label: "Women's Health & IVF", blurb: "Fertility, progesterone and vaginal care", icon: "🌸", image: "/range-pharma.webp", test: /ivf|crinone|vaginal|progesterone/i },
  // Catch-all: keep last so it only receives what no other group matched.
  { slug: "general-medicines", label: "General Medicines", blurb: "General pharmaceutical injections, tablets, capsules and critical care", icon: "💊", image: "/range-pharma.webp", test: /.*/ },
];

export const groups: ProductGroup[] = defs.map(({ test, ...g }) => ({ ...g, items: [] }));
// Division for a category whose saved group is missing or no longer exists.
export const divisionFor = (label: string) => defs.find(d => d.test.test(label))!.slug;
for (const [label, slug] of raw) {
  const group = groups.find(g => g.slug === divisionFor(label))!;
  group.items.push({ slug, label, group: group.slug });
}

// A product can be put straight into a division. It is then stored in one category that carries the
// division's name (made the first time it is used), which the website does not list as a sub-category.
export const mainCategory = (division: string) => division + "-range";
// the division when `category` is such a choice ("main:…" while it has not been made yet), else ""
export const mainDivision = (category: unknown) =>
  defs.find(d => category === mainCategory(d.slug) || category === "main:" + d.slug)?.slug ?? "";

export const categories = groups.flatMap(g => g.items);
export const categoryHref = (slug: string) => `/products/${slug}`;
export const findCategory = (slug: string) => {
  const category = categories.find(c => c.slug === slug);
  return category && { category, group: groups.find(g => g.slug === category.group)! };
};

// Built-in defaults for lib/data.ts (the live lists come from MongoDB once edited in /admin).
export const staticCategories: ProductCategory[] = categories;
export const staticGroups: Omit<ProductGroup, "items">[] = groups.map(({ items, ...g }) => g);
