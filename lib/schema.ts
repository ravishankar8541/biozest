import { aboutPageForm, divisionsForm, otherPagesForm, productListForm, productPageForm, servicesPageForm } from "./pageContent";
import { formatCardPrice, productDiscount } from "./productPrice";
import { categories as galleryCategories } from "./gallery";
import { divisionFor, mainCategory, mainDivision, staticGroups } from "../app/products/data";
// Shared by the admin UI (to draw forms) and the API (to validate what gets saved).
export type FieldType = "text" | "textarea" | "image" | "images" | "images" | "number" | "select" | "bool" | "specs" | "strings" | "list";
export type Field = {
  name: string;
  label: string;
  type: FieldType;
  hint?: string;
  options?: { value: string; label: string }[];
  optionsFrom?: "categories";
  fields?: Field[]; // for type "list"
  half?: boolean; // two side by side in the home section drawer
  group?: string; // heading shown above this field, where a new part of the form starts
  hidden?: boolean; // saved with the form but not shown
};
export type CollectionDef = { key: string; label: string; icon: string; title: string; subtitle?: string; fields: Field[]; readOnly?: boolean; slugFrom?: string };
export type SingletonDef = { key: string; label: string; icon: string; fields: Field[]; hint?: string };

export const groupOptions = staticGroups.map(g => ({ value: g.slug, label: g.label }));

// The division a category is listed under: the saved one or, for older and blank values, one worked out from its name.
export const divisionOf = (group: unknown, label: unknown) =>
  staticGroups.find(g => g.slug === group)?.slug ?? divisionFor(String(label ?? ""));

export { mainCategory, mainDivision };
export const staticDivisionLabel = (slug: string) => staticGroups.find(g => g.slug === slug)?.label ?? "";

export const collections: CollectionDef[] = [
  { key: "products", label: "Products", icon: "💊", title: "name", subtitle: "category", fields: [
    { name: "category", label: "Category", type: "select", optionsFrom: "categories", group: "Basics and pictures" },
    { name: "name", label: "Product name", type: "text" },
    { name: "images", label: "Product pictures (up to 8)", type: "images", hint: "The first picture is the main one. Customers can click the small pictures to switch. Transparent PNG/WebP looks best." },
    { name: "availability", label: "Availability", type: "select", options: [{ value: "out", label: "Out of stock" }] },
    { name: "specs", label: "Product details", type: "specs", group: "Price and details", hint: "These values populate the six summary cards. Include the price unit, labelled strength and pack quantity. Composition supplies the active ingredient. Category follows the selected division." },
    { name: "hideDiscount", label: "Hide discount percentage", type: "bool", hidden: true },
    { name: "mrp", label: "MRP (optional)", type: "text", hint: "Use the same unit as the indicative price, e.g. ₹1,200 / vial. Savings appear only when the units match and MRP is higher." },
    { name: "description", label: "Product information", type: "textarea", group: "Product overview" },
    { name: "background", label: "Background and date of approval", type: "textarea" },
    { name: "descriptionImage", label: "Picture under the product information (optional)", type: "image" },
    { name: "keyBenefits", label: "Key benefits (one per line)", type: "textarea", hint: "Use verified product information only. Leave blank to hide this list." },
    { name: "goodToKnow", label: "Good to know (one per line)", type: "textarea" },
    { name: "uses", label: "Uses", type: "textarea", group: "Medicine guide" },
    { name: "mechanism", label: "How it works", type: "textarea" },
    { name: "directions", label: "Directions for use", type: "textarea" },
    { name: "sideEffects", label: "Side effects", type: "textarea" },
    { name: "safety", label: "Warnings and safety", type: "textarea" },
    { name: "precautions", label: "Precautions and monitoring", type: "textarea", hint: "Include only verified precautions from the product leaflet." },
    { name: "tips", label: "Expert tips", type: "textarea" },
    { name: "allergen", label: "Allergen information", type: "textarea" },
    { name: "storage", label: "Storage", type: "textarea" },
    { name: "packNotes", label: "Pack and price explanation (one note per line)", type: "textarea" },
    { name: "extraSections", label: "Additional product explanations", type: "list", fields: [
      { name: "heading", label: "Section heading", type: "text" },
      { name: "body", label: "Explanation", type: "textarea" },
      { name: "image", label: "Picture (optional)", type: "image" },
    ] },
    { name: "faqs", label: "FAQs on this product’s page", type: "list", group: "FAQs and references", fields: [
      { name: "question", label: "Question", type: "text" },
      { name: "answer", label: "Answer", type: "textarea" },
    ] },
    { name: "faqsOnly", label: "Only these questions", type: "bool", hidden: true },
    { name: "references", label: "References (label → https:// link)", type: "specs" },
    { name: "summary", label: "Short text on the banner", type: "textarea", group: "Top banner" },
    { name: "heroImage", label: "Banner product picture", type: "image" },
    { name: "bannerImage", label: "Banner background picture", type: "image" },
    { name: "seoTitle", label: "Browser tab / Google title", type: "text", group: "Google" },
    { name: "seoDescription", label: "Google description", type: "textarea" },
    { name: "order", label: "Sort order (small number shows first)", type: "number", group: "Order" },
  ] },
  { key: "categories", label: "Product categories", icon: "🗂️", title: "label", subtitle: "group", slugFrom: "label", fields: [
    { name: "label", label: "Category name", type: "text" },
    { name: "slug", label: "Web address (slug)", type: "text", hint: "Lower case, dashes only. Leave empty to create from the name." },
    { name: "group", label: "Division", type: "select", options: groupOptions, hint: "The category and its products appear on this division’s page. Leave as “choose” to pick it from the name." },
    { name: "image", label: "Banner picture (optional)", type: "image", hint: "Top banner of this category’s page. Empty: the Products banner is used." },
    { name: "intro", label: "Text above the products (optional)", type: "textarea", hint: "Shown under the banner, before the product cards. Blank line = new paragraph." },
    { name: "more", label: "Text below the products (optional)", type: "textarea", hint: "Shown after the product cards, e.g. extra information, notes, ordering details." },
    { name: "order", label: "Sort order", type: "number" },
  ] },
  { key: "molecules", label: "Molecules", icon: "🧪", title: "name", fields: [
    { name: "name", label: "Molecule name", type: "text", hint: "Shown in the Molecules Directory, sorted A to Z. Molecules from your products' Composition are added automatically." },
    { name: "image", label: "Picture (optional)", type: "image" },
    { name: "overview", label: "Overview", type: "textarea", hint: "Sections left empty are not shown. Blank line = new paragraph." },
    { name: "background", label: "Background and date of approval", type: "textarea" },
    { name: "uses", label: "Uses", type: "textarea" },
    { name: "administration", label: "Administration", type: "textarea" },
    { name: "sideEffects", label: "Side effects", type: "textarea" },
    { name: "warnings", label: "Warnings", type: "textarea" },
    { name: "precautions", label: "Precautions", type: "textarea" },
    { name: "tips", label: "Expert tips", type: "textarea" },
    { name: "faqs", label: "FAQs", type: "list", fields: [
      { name: "question", label: "Question", type: "text" },
      { name: "answer", label: "Answer", type: "textarea" },
    ] },
    { name: "references", label: "References (label → https:// link)", type: "specs" },
  ] },
  { key: "gallery", label: "Corporate Gallery", icon: "📷", title: "title", subtitle: "category", fields: [
    { name: "title", label: "Photo caption", type: "text" },
    { name: "image", label: "Gallery photo", type: "image" },
    { name: "category", label: "Category", type: "select", options: galleryCategories.map(value => ({ value, label: value })) },
    { name: "order", label: "Sort order (lower numbers first)", type: "number" },
    { name: "hidden", label: "Hide from public gallery", type: "bool" },
  ] },
  { key: "certificates", label: "Certificates", icon: "🏅", title: "title", subtitle: "authority", fields: [
    { name: "title", label: "Certificate name", type: "text" },
    { name: "authority", label: "Issued by", type: "text" },
    { name: "idLabel", label: "Number label (e.g. GSTIN)", type: "text" },
    { name: "idValue", label: "Number", type: "text" },
    { name: "note", label: "Short note", type: "textarea" },
    { name: "image", label: "Certificate image", type: "image" },
    { name: "order", label: "Sort order", type: "number" },
  ] },
  { key: "testimonials", label: "Testimonials", icon: "💬", title: "name", subtitle: "location", fields: [
    { name: "quote", label: "Review", type: "textarea" },
    { name: "name", label: "Customer name", type: "text" },
    { name: "location", label: "City / State", type: "text" },
    { name: "country", label: "Country", type: "text" },
    { name: "order", label: "Sort order", type: "number" },
  ] },
  { key: "faqs", label: "FAQs", icon: "❓", title: "question", fields: [
    { name: "question", label: "Question", type: "text" },
    { name: "answer", label: "Answer", type: "textarea" },
    { name: "order", label: "Sort order", type: "number" },
  ] },
  { key: "blogs", label: "Blogs", icon: "📝", title: "title", subtitle: "date", slugFrom: "title", fields: [
    { name: "title", label: "Title", type: "text" },
    { name: "slug", label: "Web address (slug)", type: "text", hint: "Leave empty to create from the title." },
    { name: "date", label: "Date", type: "text", hint: "e.g. 25 December 2026" },
    { name: "category", label: "Category", type: "text", hint: "Pick one from the list or type a new one. It becomes a filter button on the blog page.", options: ["Medicine Safety", "Affordability", "Cancer Care", "Bone Health"].map(c => ({ value: c, label: c })) },
    { name: "image", label: "Cover image", type: "image", hint: "Wide picture, 3:2 (e.g. 1536×1024)." },
    { name: "excerpt", label: "Short summary", type: "textarea" },
    { name: "body", label: "Article text", type: "textarea", hint: "Leave a blank line between blocks. Start a line with ## for a heading, ### for a question or small heading, - for bullets, 1. for numbered steps." },
    { name: "published", label: "Published (visible on the website)", type: "bool" },
  ] },
  { key: "enquiries", label: "Enquiries", icon: "📩", title: "first", subtitle: "email", readOnly: true, fields: [
    { name: "first", label: "First name", type: "text" },
    { name: "last", label: "Last name", type: "text" },
    { name: "email", label: "Email", type: "text" },
    { name: "phone", label: "Phone", type: "text" },
    { name: "message", label: "Message", type: "textarea" },
  ] },
];

export const singletons: SingletonDef[] = [
  productPageForm, productListForm, divisionsForm, aboutPageForm, servicesPageForm, otherPagesForm,
  { key: "hero", label: "Home – Hero banner", icon: "🏠", fields: [
    { name: "eyebrow", label: "Small line on top", type: "text" },
    { name: "line1", label: "Heading – first line", type: "text" },
    { name: "accent", label: "Heading – coloured line", type: "text" },
    { name: "rotatorLabel", label: "Rotating text label", type: "text", hint: "The words that rotate after it are the division names." },
    { name: "text", label: "Paragraph", type: "textarea" },
    { name: "primaryButton", label: "Main button text", type: "text" },
    { name: "secondaryButton", label: "Second button text", type: "text" },
    { name: "video", label: "Background video", type: "image", hint: "Upload an MP4 or paste a video link." },
  ] },
  { key: "range", label: "Product range", icon: "💊", hint: "The boxes beside this text are the product divisions that have at least one category (the “Product categories” list). Each box picture can be changed below (square looks best); remove one to get the built-in picture back.", fields: [
    { name: "label", label: "Small label", type: "text" },
    { name: "title", label: "Heading", type: "text" },
    { name: "text", label: "Paragraph", type: "textarea" },
    { name: "button", label: "Button text", type: "text" },
    ...staticGroups.map(g => ({ name: "image_" + g.slug, label: g.label + " – picture", type: "image" as const, half: true })),
  ] },
  { key: "about", label: "About us strip", icon: "ℹ️", fields: [
    { name: "label", label: "Small label", type: "text" },
    { name: "title", label: "Heading", type: "text" },
    { name: "text", label: "Paragraph", type: "textarea" },
    { name: "button", label: "Button text", type: "text" },
    { name: "image", label: "Side banner picture", type: "image" },
    { name: "facts", label: "3 key facts", type: "list", fields: [
      { name: "title", label: "Big text", type: "text" },
      { name: "detail", label: "Small text", type: "text" },
    ] },
  ] },
  { key: "wellness", label: "Health & Wellness", icon: "🌿", fields: [
    { name: "label", label: "Small label", type: "text" },
    { name: "title", label: "Heading", type: "text" },
    { name: "text", label: "Paragraph", type: "textarea" },
    { name: "button", label: "Button text", type: "text" },
    { name: "image", label: "Family picture", type: "image" },
    { name: "benefits", label: "Benefits (keep 3)", type: "strings" },
  ] },
  { key: "why", label: "Who we are", icon: "🏢", hint: "The phone number in this section comes from “Logo & site settings” → Phone 1.", fields: [
    { name: "pill", label: "Small label", type: "text" },
    { name: "title", label: "Heading – first part", type: "text" },
    { name: "titleAccent", label: "Heading – coloured part", type: "text" },
    { name: "text", label: "Paragraph", type: "textarea" },
    { name: "meterLabel", label: "Progress bar label", type: "text" },
    { name: "meterValue", label: "Progress bar % (0-100)", type: "number" },
    { name: "stats", label: "2 number boxes", type: "list", fields: [
      { name: "value", label: "Number", type: "number" },
      { name: "suffix", label: "After the number (e.g. % or /7)", type: "text" },
      { name: "label", label: "Label", type: "text" },
    ] },
    { name: "button", label: "Button text", type: "text" },
    { name: "callLabel", label: "Call box small text", type: "text" },
    { name: "image", label: "Team picture", type: "image" },
  ] },
  { key: "reach", label: "Our reach (map)", icon: "🌍", hint: "The pins on the map are fixed; the country names are part of the right block text.", fields: [
    { name: "title", label: "Big heading", type: "text" },
    { name: "subtitle", label: "Sub heading", type: "text" },
    { name: "indiaTitle", label: "Left block – title", type: "text" },
    { name: "indiaText", label: "Left block – text", type: "textarea" },
    { name: "intlTitle", label: "Right block – title", type: "text" },
    { name: "intlText", label: "Right block – text", type: "textarea" },
  ] },
  { key: "faq", label: "FAQ section", icon: "❓", hint: "To change the questions and answers use the “FAQs” list in the left menu. The phone number comes from “Logo & site settings” → Phone 1.", fields: [
    { name: "pill", label: "Small label", type: "text" },
    { name: "title", label: "Heading – first part", type: "text" },
    { name: "titleAccent", label: "Heading – coloured part", type: "text" },
    { name: "badge", label: "Badge on the picture", type: "text" },
    { name: "helpText", label: "Phone box text", type: "text" },
    { name: "image", label: "Pharmacist picture", type: "image" },
  ] },
  { key: "contact", label: "Contact / enquiry form", icon: "📞", hint: "Also used on the Products page. The phone number comes from “Logo & site settings” → Phone 1.", fields: [
    { name: "pill", label: "Small label", type: "text" },
    { name: "title", label: "Heading – first part", type: "text" },
    { name: "titleAccent", label: "Heading – coloured part", type: "text" },
    { name: "text", label: "Paragraph", type: "textarea" },
    { name: "points", label: "Bullet points", type: "strings" },
    { name: "callLabel", label: "Call box small text", type: "text" },
    { name: "availability", label: "Availability line", type: "text" },
  ] },
  { key: "testimonials", label: "Testimonials", icon: "💬", hint: "To change the reviews themselves use the “Testimonials” list in the left menu.", fields: [
    { name: "label", label: "Small label", type: "text" },
    { name: "title", label: "Heading", type: "text" },
  ] },
  { key: "banners", label: "Page banners", icon: "🖼️", hint: "Change the banner picture and heading of every page.", fields: [
    { name: "aboutImage", label: "About Us – banner picture", type: "image" },
    { name: "aboutTitle", label: "About Us – heading", type: "text" },
    { name: "aboutText", label: "About Us – sub text", type: "textarea" },
    { name: "servicesImage", label: "Services – banner picture", type: "image" },
    { name: "servicesTitle", label: "Services – heading", type: "text" },
    { name: "servicesText", label: "Services – sub text", type: "textarea" },
    { name: "certificatesImage", label: "Certificates – banner picture", type: "image" },
    { name: "certificatesTitle", label: "Certificates – heading", type: "text" },
    { name: "certificatesAccent", label: "Certificates – coloured heading part", type: "text" },
    { name: "certificatesText", label: "Certificates – sub text", type: "textarea" },
    { name: "moleculesImage", label: "Molecules – banner picture", type: "image" },
    { name: "moleculesTitle", label: "Molecules – heading", type: "text" },
    { name: "moleculesAccent", label: "Molecules – coloured heading part", type: "text" },
    { name: "moleculesText", label: "Molecules – sub text", type: "textarea" },
    { name: "contactImage", label: "Contact Us – banner picture", type: "image" },
    { name: "contactTitle", label: "Contact Us – heading", type: "text" },
    { name: "contactText", label: "Contact Us – sub text", type: "textarea" },
    { name: "productsImage", label: "Products – banner picture", type: "image", hint: "Used on the Products page, the division and category pages and behind each product’s name. Leave empty for the built-in design." },
    { name: "productsTitle", label: "Products page – heading", type: "text", hint: "Only the main Products page. “Products” is shown as “Our Products”." },
  ] },
  { key: "highlights", label: "Home – 5 highlights strip", icon: "⭐", fields: [
    { name: "items", label: "Highlights (keep 5)", type: "list", fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
    ] },
  ] },
  { key: "settings", label: "Logo & site settings", icon: "⚙️", hint: "Logo, browser-tab icon, footer text and contact details used across the whole website.", fields: [
    { name: "logo", label: "Website logo (header, footer, loading screen)", type: "image", hint: "A transparent PNG works best. Remove it to go back to the original logo." },
    { name: "favicon", label: "Browser tab icon (favicon)", type: "image", hint: "Small square picture, e.g. 256 × 256 PNG." },
    { name: "siteTitle", label: "Website name (browser tab / Google)", type: "text" },
    { name: "siteDescription", label: "Short description for Google", type: "textarea" },
    { name: "footerAbout", label: "Footer – about text", type: "textarea" },
    { name: "contactPerson", label: "Footer – contact person", type: "text" },
    { name: "address", label: "Address (footer and Contact page)", type: "textarea" },
    { name: "phone1", label: "Phone 1 – main number", type: "text", hint: "Used for the Call and WhatsApp buttons on the whole website. Write with country code, e.g. +91 99995 01258" },
    { name: "phone2", label: "Phone 2 (footer and Contact page)", type: "text" },
    { name: "email", label: "Email (footer and Contact page)", type: "text" },
    { name: "supportLine", label: "Footer – customer care line", type: "text" },
    { name: "linkedin", label: "LinkedIn link", type: "text", hint: "Full address starting with https://. Leave empty to hide the icon." },
    { name: "facebook", label: "Facebook link", type: "text", hint: "While empty, the icon opens facebook.com." },
    { name: "instagram", label: "Instagram link", type: "text", hint: "While empty, the icon opens instagram.com." },
    { name: "youtube", label: "YouTube link", type: "text", hint: "While empty, the icon opens youtube.com." },
  ] },
];

// The home page sections in their built-in order (key + label) — used by the section manager.
export const homeSectionList = [
  { key: "hero", label: "Hero banner", icon: "🏠" },
  { key: "highlights", label: "5 highlights strip", icon: "⭐" },
  { key: "range", label: "Product range", icon: "💊", list: "categories", listLabel: "Categories" },
  { key: "about", label: "About us strip", icon: "ℹ️" },
  { key: "wellness", label: "Health & Wellness", icon: "🌿" },
  { key: "why", label: "Who we are", icon: "🏢" },
  { key: "reach", label: "Our reach (map)", icon: "🌍" },
  { key: "faq", label: "FAQ section", icon: "❓", list: "faqs" },
  { key: "contact", label: "Contact / enquiry form", icon: "📞" },
  { key: "testimonials", label: "Testimonials", icon: "💬", list: "testimonials" },
];

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

// Address of each product inside its category; repeated names get -2, -3…
export function withSlugs<T extends { name: string; category?: string }>(rows: T[]) {
  const used = new Set<string>();
  const reserved = new Set(rows.map(r => (r.category ?? "") + "/" + (slugify(r.name ?? "") || "product")));
  return rows.map(r => {
    const base = slugify(r.name ?? "") || "product";
    const prefix = (r.category ?? "") + "/";
    let slug = base;
    if (used.has(prefix + slug)) {
      let n = 2;
      do { slug = base + "-" + n++; }
      while (used.has(prefix + slug) || reserved.has(prefix + slug));
    }
    used.add(prefix + slug);
    return { ...r, slug };
  });
}

const str = (v: unknown, max = 8000) => (typeof v === "string" ? v.slice(0, max) : "");

export const productFields = [
  // the same labels the product page's "Manufacturer" card reads; "Marketed by" stays a detail row of its own
  ["Manufacturer", /^(manufacturer|manufactured by|manufacturer name)$/i],
  ["Indicative price", /^(indicative |selling |unit |product )?price$/i],
  ["Strength", /^strength$/i],
  ["Pack size", /^pack(aging)?( size)?$/i],
  ["Form", /^(product )?form$/i],
  ["Composition", /^(salt )?composition$/i],
  ["Prescription", /^prescription( required)?$/i],
  ["Available schemes", /^(available schemes?|patient assistance program(?:me)?|pap)$/i],
] as const;

export function normalizeProduct(doc: Record<string, unknown>) {
  const images = Array.isArray(doc.images)
    ? doc.images.map(src => str(src, 1000).trim()).filter(Boolean) : [];
  const specs = Array.isArray(doc.specs) ? doc.specs.filter(Array.isArray)
    .map(row => [str(row[0], 200).trim(), str(row[1], 1000).trim()])
    .filter(([label, value]) => value || (label && !productFields.some(([, pattern]) => pattern.test(label)))) : [];
  const pack = specs.find(([label]) => /^pack(aging)?( size)?$/i.test(label))?.[1];
  for (const row of specs) {
    if (productFields.some(([name, pattern]) => name === "Indicative price" && pattern.test(row[0]))) {
      row[1] = formatCardPrice(row[1], pack);
    }
  }
  const mrp = formatCardPrice(str(doc.mrp).trim(), pack);
  return { ...doc, name: str(doc.name, 2000).trim(), specs, images, image: images[0] ?? "", mrp, discountPercent: productDiscount(specs, mrp) };
}

// Keeps only the fields the schema knows about, with the right types.
export function clean(fields: Field[], input: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const f of fields) {
    const v = input?.[f.name];
    switch (f.type) {
      case "number": out[f.name] = Number.isFinite(Number(v)) && v !== "" && v != null ? Number(v) : 0; break;
      case "bool": out[f.name] = v === true; break;
      case "images": out[f.name] = Array.isArray(v) ? v.map(x => str(x, 1000)).filter(Boolean).slice(0, 8) : []; break;
      case "strings": out[f.name] = Array.isArray(v) ? v.map(x => str(x, 300)).filter(Boolean) : []; break;
      case "specs": out[f.name] = Array.isArray(v)
        ? v.filter(r => Array.isArray(r)).map(r => [str(r[0], 200), str(r[1], 1000)]).filter(r => r[0] || r[1]) : []; break;
      case "list": out[f.name] = Array.isArray(v) && f.fields ? v.map(x => clean(f.fields!, x as Record<string, unknown>)) : []; break;
      default: out[f.name] = str(v, f.type === "textarea" ? 20000 : 2000);
    }
  }
  return out;
}
