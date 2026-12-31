// Everything a product page says about one product: what the admin wrote for it, else the molecule's
// text, else the default text. The page and the admin's product form both read it from here.
import { compositionsOf } from "./molecule";
import { fill, fillSentences, lacks, type productPageDefaults } from "./pageContent";

type Faq = { question: string; answer: string };
export type ContentProduct = {
  name: string; image?: string; images?: string[]; specs: string[][]; description?: string;
  summary?: string; heroImage?: string; bannerImage?: string; seoTitle?: string; seoDescription?: string;
  uses?: string; mechanism?: string; directions?: string; sideEffects?: string; safety?: string; precautions?: string;
  tips?: string; allergen?: string; storage?: string; background?: string; packNotes?: string;
  faqs?: Faq[]; faqsOnly?: boolean; references?: string[][];
};
export type ContentMolecule = {
  overview?: string; background?: string; uses?: string; administration?: string; sideEffects?: string;
  warnings?: string; precautions?: string; tips?: string; faqs?: Faq[]; references?: string[][];
};

// fields of a product that fill themselves in when left empty
export const autoFields = ["summary", "heroImage", "bannerImage", "description", "background", "uses", "mechanism", "directions",
  "sideEffects", "safety", "precautions", "tips", "allergen", "storage", "packNotes", "seoTitle", "seoDescription", "faqs", "references"] as const;

export const spec = (specs: string[][], label: RegExp) => specs.find(([l]) => label.test(l))?.[1];
const web = (rows?: string[][]) => (rows ?? []).filter(([, url]) => /^https?:\/\//i.test(url));

export function productContent(item: ContentProduct, page: typeof productPageDefaults, molecule: ContentMolecule | undefined, category: string, banner: string) {
  const composition = [...new Set(compositionsOf(item.specs))].join(" + ");
  const manufacturer = spec(item.specs, /^(manufacturer|manufactured by|manufacturer name)$/i);
  const maker = manufacturer || spec(item.specs, /marketed|company/i);
  const price = spec(item.specs, /price/i);
  const strength = spec(item.specs, /^strength$/i);
  const pack = spec(item.specs, /^pack(aging)?( size)?$/i) ?? spec(item.specs, /packag/i);
  const ingredient = composition || spec(item.specs, /composition/i);
  const vars = { name: item.name, category, maker, ingredient, strength, pack, price };
  const word = (t: string) => fill(t, vars);
  const own = (value: string | undefined, other: string | undefined) => value?.trim() ? value : other ?? "";

  const uses = own(item.uses, molecule?.uses);
  const directions = own(item.directions, molecule?.administration || word(page.directionsText));
  const sideEffects = own(item.sideEffects, molecule?.sideEffects);
  const kept = spec(item.specs, /storage/i);
  const storage = own(item.storage, kept ? `${kept}. Keep in the original pack, away from children.` : word(page.storageText));
  const background = own(item.background, molecule?.background);

  const answers = { ...vars, uses, directions, sideEffects, storage, delivery: page.delivery };
  const written = (item.faqs ?? []).filter(f => f.question && f.answer);
  const faqs: Faq[] = item.faqsOnly ? written : [
    ...written,
    ...(molecule?.faqs ?? []).filter(f => f.question && f.answer),
    ...page.autoFaqs.filter(f => f.question && f.answer && !lacks(f.question + f.answer, answers))
      .map(f => ({ question: fill(f.question, answers), answer: fill(f.answer, answers) })),
  ];

  const slug = composition.toLowerCase();
  const medline = slug === "palbociclib" ? "a615013" : slug === "sunitinib" ? "a607052" : undefined;
  const ownReferences = web(item.references);
  const references = ownReferences.length ? ownReferences : [
    ...web(molecule?.references),
    ...(medline ? [["MedlinePlus - " + composition, "https://medlineplus.gov/druginfo/meds/" + medline + ".html"]] : []),
  ];

  return {
    vars, word, composition, ingredient, manufacturer, maker, price, strength, pack,
    summary: own(item.summary, item.description),
    heroImage: item.heroImage || item.image || item.images?.find(Boolean) || "",
    bannerImage: item.bannerImage || banner,
    description: own(item.description, background ? "" : fillSentences(page.descriptionText, vars)),
    background, uses, directions, sideEffects, storage, faqs, references,
    mechanism: own(item.mechanism, molecule?.overview),
    safety: own(item.safety, molecule?.warnings || word(page.safetyText)),
    precautions: own(item.precautions, molecule?.precautions),
    tips: own(item.tips, molecule?.tips),
    allergen: own(item.allergen, fill(page.allergenText, { ...vars, ingredient: ingredient || "this medicine" })),
    packNotes: own(item.packNotes, [strength && word(page.strengthNote), pack && word(page.packNote), price && word(page.priceExplain)].filter(Boolean).join("\n")),
    seoTitle: fill(item.seoTitle || page.seoTitle, vars),
    seoDescription: fill(item.seoDescription || page.seoDescription, vars),
  };
}
