export type ProductGroup = {
  slug: string;
  label: string;
  blurb: string;
  icon: string;
  image: string;
  items: ProductCategory[];
};
export type ProductCategory = { slug: string; label: string; group: string };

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
  { slug: "oncology-cancer-care", label: "Oncology & Cancer Care", blurb: "Anti cancer injections, tablets and targeted therapies", icon: "🎗️", image: "/range-oncology.webp", test: /^(?!pharma).*(cancer|azacitidine|gemcitabain|trastuzumab|denosumab)/i },
  { slug: "anti-infectives", label: "Anti-Infectives", blurb: "Antibiotics, carbapenems and anti-viral medicines", icon: "🧫", image: "/range-antibiotic.webp", test: /antibiotic|meropenem|ceftazidime|doripenem|infective|hiv|arteether/i },
  { slug: "antifungal", label: "Antifungal", blurb: "Antifungal injections and medicines", icon: "💊", image: "/range-antifungal.webp", test: /fungal|fluconazole|posaconazole/i },
  { slug: "womens-health-ivf", label: "Women's Health & IVF", blurb: "Fertility, progesterone and vaginal care", icon: "🌸", image: "/range-pharma.webp", test: /ivf|crinone|vaginal|progesterone/i },
  { slug: "critical-care-hematology", label: "Critical Care & Hematology", blurb: "Anticoagulants, erythropoietin, iron and critical care", icon: "🩸", image: "/vials.webp", test: /enoxaparin|erythropo|ferric|streptokinase|critical|anti d|methylpred/i },
  // Catch-all: keep last so it only receives what no other group matched.
  { slug: "injectables-tablets", label: "Injectables & Tablets", blurb: "General pharmaceutical injections, tablets and capsules", icon: "💉", image: "/range-pharma.webp", test: /.*/ },
];

export const groups: ProductGroup[] = defs.map(({ test, ...g }) => ({ ...g, items: [] }));
for (const [label, slug] of raw) {
  const i = defs.findIndex(d => d.test.test(label));
  groups[i].items.push({ slug, label, group: groups[i].slug });
}
// Catch-all group is shown first.
groups.unshift(groups.pop()!);

export const categories = groups.flatMap(g => g.items);
export const categoryHref = (slug: string) => `/products/${slug}`;
export const findCategory = (slug: string) => {
  const category = categories.find(c => c.slug === slug);
  return category && { category, group: groups.find(g => g.slug === category.group)! };
};

// Built-in defaults for lib/data.ts (the live lists come from MongoDB once edited in /admin).
export const staticCategories: ProductCategory[] = categories;
export const staticGroups: Omit<ProductGroup, "items">[] = groups.map(({ items, ...g }) => g);
