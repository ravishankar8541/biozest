// Built-in text and pictures of the product, About and Services pages, and the admin forms that change them.
// An emptied field in the admin shows the built-in value again.
import type { Field, SingletonDef } from "./schema";
import { staticGroups } from "../app/products/data";
import { team } from "./team";

/* ---------- {name}-style words inside admin text ---------- */

type Vars = Record<string, string | number | undefined>;

export const fill = (text: string, vars: Vars) =>
  text.replace(/\{(\w+)\}/g, (all, key: string) => (key in vars ? String(vars[key] ?? "") : all));

/** true when the text asks for something this product does not have */
export const lacks = (text: string, vars: Vars) =>
  [...text.matchAll(/\{(\w+)\}/g)].some(([, key]) => key in vars && !vars[key]);

/** like fill, but leaves out whole sentences about things this product does not have */
export const fillSentences = (text: string, vars: Vars) =>
  text.split(/(?<=\.)\s+/).filter(s => !lacks(s, vars)).map(s => fill(s, vars)).join(" ");

export const lines = (text?: string) => String(text ?? "").split("\n").map(x => x.trim()).filter(Boolean);

/* ---------- defaults ---------- */

export const productPageDefaults = {
  seoTitle: "{name} - Price, Uses & Details | BioZest Healthcare",
  seoDescription: "{name}: composition, pack size, uses, safety information and enquiry from BioZest Healthcare, New Delhi.",

  patternImage: "/images/footer-molecules.svg",
  sourcedLabel: "Sourced from:",
  sourcedFrom: "",
  prescriptionBadge: "Prescription Required",
  availableBadge: "✓ Available",
  outBadge: "Out of stock",
  quoteButton: "Request Quote",
  contactButton: "Contact Us",

  glanceTitle: "{name}",
  glanceAccent: "at a glance",
  glanceText: "Review product details below. Our team can confirm current pricing, availability and delivery options.",
  priceOnRequest: "Price on request",
  indicativeLabel: "Indicative price",
  priceNote: "",
  schemesTitle: "Available Schemes",
  assistanceTitle: "Patient Assistance",
  assistanceText: "Ask our team whether a patient assistance program is available for {name} and what documents you may need.",
  alternativesLink: "View Alternatives",
  descriptionTitle: "Product Description",
  descriptionText: "{name} is listed under {category}. The active ingredient is {ingredient}. The listed supplier or manufacturer is {maker}. Confirm the exact pack and availability with our team.",

  onThisPage: "On this page",
  overviewLink: "Product overview",
  guideLabel: "Medicine guide",
  guideText: "This guide provides general information. Follow your prescription and the leaflet supplied with your pack. Ask your pharmacist about any differences.",
  benefitsTitle: "Key Benefits",
  notesTitle: "Good to Know",
  usesTitle: "What is it used for?",
  actionTitle: "How it works",
  directionsTitle: "Directions for Use",
  sideEffectsTitle: "Side Effects",
  safetyTitle: "Warnings and safety",
  precautionsTitle: "Precautions and monitoring",
  tipsTitle: "Expert Tips",
  allergenTitle: "Allergen Information",
  storageTitle: "Storage",

  directionsText: "Use exactly as prescribed by your doctor and follow the instructions on the pack.",
  safetyText: "Tell your doctor about your medical conditions, allergies and all other medicines before using this product.",
  allergenText: "Do not use if you are allergic to {ingredient} or any other ingredient in this product. See the pack leaflet for the full list of ingredients.",
  storageText: "Store as directed on the product label, in the original pack and away from children.",

  detailsTitle: "Product details",
  strengthNote: "Strength refers to the amount or concentration of the active ingredient. The listed strength ({strength}) does not tell you how much to take.",
  packNote: "The listed pack contains {pack}. Check the quantity against your prescription before ordering.",
  priceExplain: "The listed price is {price}. Confirm the pack size, current price and batch expiry when requesting a quote.",
  specsTitle: "Full specifications",
  quoteForButton: "Request Quote for {name}",
  teamButton: "Contact Our Team",
  shareTitle: "Share this product",

  faqsTitle: "Frequently Asked Questions",
  delivery: "Delivery time depends on your location and stock. Our team confirms the expected date before you place the order.",
  autoFaqs: [
    { question: "What is {name} used for?", answer: "{uses}" },
    { question: "How do I take {name}?", answer: "{directions}" },
    { question: "What side effects should I watch for?", answer: "{sideEffects} Contact your doctor if any side effect is severe or does not go away." },
    { question: "Where can I get {name}?", answer: "Send us an enquiry on WhatsApp or through the contact page. Our team will confirm availability, batch expiry and delivery details." },
    { question: "What is the price of {name}?", answer: "The indicative price is {price}. Prices can change with batch and quantity, so please request a quote for the current price." },
    { question: "How should I store it at home?", answer: "{storage}" },
    { question: "Can I take it with other medicines?", answer: "Some medicines can affect each other. Give your doctor or pharmacist a full list of your medicines, including supplements, before using it." },
    { question: "Is it safe during pregnancy or breastfeeding?", answer: "Tell your doctor if you are pregnant, planning a pregnancy or breastfeeding. Use it only if your doctor advises it." },
    { question: "How long does delivery take?", answer: "{delivery}" },
    { question: "Do I need a prescription?", answer: "Prescription medicines are supplied only against a valid prescription from a registered medical practitioner." },
  ],
  referencesTitle: "References",

  whyTitle: "Why Choose {name}?",
  whyIntro: "From checking the pack and batch details to arranging delivery, our team can help you plan your order.",
  why: [
    { title: "Genuine Sourcing", text: "Products are supplied in the manufacturer's original pack with batch and expiry details.", image: "" },
    { title: "Quality Checks", text: "Ask us for the batch number and expiry date before you confirm your order.", image: "" },
    { title: "Delivery Support", text: "Supply and export from New Delhi, with delivery options confirmed for your location.", image: "" },
    { title: "Expert Support", text: "Our team helps with availability, pack sizes and pricing enquiries.", image: "" },
  ],

  alternativesTitle: "Alternative Medicines with Same Molecule",
  sameMoleculeBadge: "Same Molecule",
  relatedTitle: "Related {category}",
  relatedLink: "View all {category}",
  makerTitle: "More from {maker}",
  makerLink: "View all from {maker}",

  readyTitle: "Ready to order {name}?",
  readyText: "Ask our team about availability, pack sizes and pricing.",
  readyImage: "",
  readyQuoteButton: "Get a quote ↗",
  readyCallButton: "Call us",

  cardAvailable: "Available",
  cardOut: "Out of stock",
  cardInStock: "In Stock",
  cardSold: "Sold out",
  cardView: "View",
  cardQuote: "Quote",
  cardNoPhoto: "Photo on request",
  cardNoPrice: "Ask for price",
  quoteMessage: "Hello BioZest, please share the current price, pack details, batch expiry and availability for {name}.",
};

export const productListDefaults = {
  kicker: "BioZest Healthcare",
  listText: "Explore medicines, vaccines and medical devices across {count} divisions. Contact our team for pricing and availability.",
  listButton: "Request a Quote",
  browseTitle: "Browse by",
  browseAccent: "Division",
  viewLabel: "View products",
  enquiryLabel: "Send enquiry",
  groupTitle: "Explore Our {division}",
  groupText: "Genuine medicines from trusted brands, carefully sourced and supplied to you on time.",
  stats: [
    { value: "{count}", label: "Products Available" },
    { value: "100%", label: "Quality Assured" },
    { value: "24/7", label: "Support Available" },
  ],
  groupEmpty: "Looking for a medicine from this division?",
  groupEmptyLink: "Send us an enquiry",
  categoryTitle: "Our",
  categoryAccent: "Products",
  categoryEmpty: "Products in this category are being updated. Contact our team for availability.",
};

export const divisionDefaults: Record<string, string> = Object.fromEntries(staticGroups.flatMap(g => [
  ["banner_" + g.slug, ""], ["blurb_" + g.slug, g.blurb], ["intro_" + g.slug, ""],
]));

export const aboutPageDefaults = {
  whoLabel: "Who we are",
  whoTitle: "Trusted pharmaceutical supply,",
  whoAccent: "delivered with care",
  whoText: "BioZest Healthcare Pvt. Ltd. is a New Delhi based wholesaler, distributor and exporter of pharmaceutical medicines, incorporated in 2013. We source and supply injections, tablets, capsules and infusions, including anti-cancer, antibiotic, antifungal, nephrology, IVF and critical care medicines.\n\nHospitals, healthcare institutions, pharmacies, distributors and international buyers come to us for careful sourcing, clear pricing and dependable supply.",
  mainImage: "/about-pharmacist.webp",
  smallImage: "/about-vials.webp",
  sinceLabel: "Since",
  sinceYear: "2013",
  checks: ["Quality-checked medicines", "Clear and fair pricing", "Export documentation support", "Round-the-clock phone assistance"],
  credentials: [
    { name: "Drug Licence", detail: "Wholesale, Form 20B" },
    { name: "ISO 9001:2015", detail: "Quality management" },
    { name: "GST Registered", detail: "Since 2017" },
    { name: "IEC Holder", detail: "Import-export code" },
    { name: "FSSAI", detail: "Registered" },
    { name: "Pvt. Ltd.", detail: "Incorporated 2013" },
  ],
  touchButton: "Get in Touch",
  stats: [
    { value: "13+", label: "Years of Experience" },
    { value: "3", label: "Core Product Ranges" },
    { value: "24x7", label: "Customer Support" },
    { value: "Global", label: "Export Reach" },
  ],
  purposeLabel: "Our purpose",
  purposeTitle: "Our Mission, Vision &",
  purposeAccent: "Values",
  purposeText: "BioZest Healthcare supplies quality pharmaceutical injections, tablets, capsules and infusion solutions, and we focus on products that are reliable, fairly priced and handled with care for everyone who depends on them.",
  purpose: [
    { letter: "M", title: "Our Mission", text: "Our mission is to improve patients' quality of life by making innovative, high-quality medicines easier to find, fairly priced and reliably delivered.", tags: "Access\nAffordability\nCare" },
    { letter: "V", title: "Our Vision", text: "Our vision is to be a leading and trusted pharmaceutical company in New Delhi, known for quality products, honest dealing and a range that helps people live healthier lives.", tags: "Trust\nQuality\nGrowth" },
    { letter: "V", title: "Our Values", text: "We put customers first, care about the growth and welfare of our team, and never compromise on quality. Every enquiry and every order is handled with honesty and responsibility.", tags: "Integrity\nCustomers first\nQuality" },
  ],
  teamLabel: "Our people",
  teamTitle: "Meet Our",
  teamAccent: "Team",
  teamText: "The people behind every enquiry, quotation and delivery at BioZest Healthcare.",
  team: team.map(m => ({ name: m.name, role: m.role, image: `/team/${m.img}.webp` })),
  eventImage: "/team/iphex.webp",
  eventTag: "iPHEX",
  eventLabel: "Exhibitions & events",
  eventTitle: "Our team at iPHEX",
  eventText: "We visited iPHEX, the pharmaceutical exhibition organised by Pharmexcil with the support of the Ministry of Commerce & Industry, Government of India.\n\nEvents like this help us meet industry partners, follow new developments in the pharma sector and serve our domestic and export customers better.",
  processLabel: "How we work",
  processTitle: "A simple,",
  processAccent: "transparent",
  processEnd: "process",
  steps: [
    { title: "Share your requirement", text: "Send us the medicine name, strength, quantity and destination." },
    { title: "Availability & quotation", text: "We confirm stock and share a clear, competitive quote quickly." },
    { title: "Documentation & packing", text: "Paperwork is prepared and products are packed to protect quality." },
    { title: "Delivery & support", text: "Your order is dispatched and our team stays with you until it arrives." },
  ],
  serveLabel: "Who we serve",
  serveTitle: "Partners across the",
  serveAccent: "healthcare chain",
  serveText: "From the doctor's clinic to the importer's warehouse, we support every link in the medicine supply chain.",
  serve: [
    { title: "Doctors", text: "Reliable access to the medicines your patients need." },
    { title: "Hospitals & Clinics", text: "Consistent institutional supply with dependable timelines." },
    { title: "Retailers", text: "Stock your pharmacy with quality products at fair pricing." },
    { title: "Distributors", text: "Bulk quantities and steady availability for your network." },
    { title: "Importers", text: "Export documentation guidance for your country." },
    { title: "Patients & Caregivers", text: "Help finding a medicine and where to source it." },
  ],
  lifeLabel: "Life at BioZest",
  lifeTitle: "Growing and celebrating",
  lifeAccent: "together",
  lifeText: "A supportive team makes better service. We make time to celebrate our work and each other.",
  lifeImage: "/team/life.webp",
  ctaTitle: "Looking for a reliable medicine supplier?",
  ctaText: "Tell us what you need and our team will get back with availability and pricing.",
  ctaContact: "Contact Us",
  ctaCall: "Call Now",
  galleryKicker: "BioZest Healthcare",
  galleryTitle: "Corporate Gallery",
  galleryTeamLabel: "The people behind BioZest",
  galleryTeamTitle: "Meet our",
  galleryTeamAccent: "team",
};

export const servicesPageDefaults = {
  portfolioTitle: "Our Service Portfolio",
  portfolioText: "How we supply medicines to patients, pharmacies, distributors and hospitals.",
  services: [
    { title: "Retail Supply Services", image: "/service-retail.webp", intro: "Patients and families can contact BioZest Healthcare to check the availability of everyday prescriptions and specialty medicines.", points: "Check the prescribed brand, strength and pack size.\nAsk about sourcing medicines that are difficult to find locally.\nConfirm the price and available quantity before ordering.\nDiscuss delivery options for a first order or refill.\nExplore patient assistance programs and their eligibility criteria." },
    { title: "Wholesale Distribution", image: "/service-wholesale.webp", intro: "We help pharmacies and distributors plan bulk purchases. Share your product list and destination with our New Delhi team for a quotation.", points: "Request quantity-based quotes for tablets, capsules and injections.\nCheck stock against your purchase list before confirming an order.\nPlan packaging and transit for temperature-sensitive products.\nCoordinate dispatch and export paperwork with your importer." },
    { title: "Specialty Medicine Supply", image: "/service-specialty.webp", intro: "Our team sources specialty medicines, including oncology treatments, antifungals and human albumin. We review each request against the exact formulation you need.", points: "Identify products by active ingredient, brand and dosage form.\nConfirm vial volume, concentration and available pack sizes.\nReview storage conditions and cold chain needs before dispatch.\nCheck sourcing timelines for urgent requests.\nAsk about assistance programs for the requested medicine." },
    { title: "Hospital Supply", image: "/service-hospital.webp", intro: "We work with hospital pharmacies and purchasing teams to source essential medicines and specialty products for planned and urgent requirements.", points: "Source injectable antibiotics, oncology medicines and infusions.\nMatch required quantities to available hospital pack sizes.\nReview delivery timelines with the receiving pharmacy.\nCoordinate order documents and shipment details.\nHelp hospital teams find patient assistance information." },
  ],
  processLabel: "How it works",
  processTitle: "Our",
  processAccent: "Process",
  processText: "How we coordinate your medicine supply, from the first availability check to delivery.",
  steps: [
    { title: "Sourcing", text: "We check availability with suppliers for the medicine, strength and quantity you request." },
    { title: "Quality Control", text: "We compare product labels, pack sizes and expiry dates with the order details before dispatch." },
    { title: "Storage & Handling", text: "We review storage instructions and plan suitable packaging for medicines that require temperature control." },
    { title: "Distribution", text: "We coordinate delivery with the receiving team and prepare the paperwork for export orders." },
  ],
  serveLabel: "Our clients",
  serveTitle: "Who We",
  serveAccent: "Serve",
  serveText: "BioZest Healthcare supplies pharmaceutical products to a wide range of healthcare organizations in India and abroad.",
  serve: [
    { title: "Hospitals & Medical Centers", text: "We supply oncology, antibiotic and infusion medicines to hospitals and medical centers, so teams have what they need for patient care." },
    { title: "Retail Pharmacies", text: "We help independent pharmacies and pharmacy chains keep steady stock of both everyday and specialty medicines." },
    { title: "Oncology & Specialty Clinics", text: "We provide anticancer injections and other specialty medicines to oncology centers, dialysis units and specialty clinics." },
    { title: "Distributors & Wholesalers", text: "We support distribution partners with bulk quantities, clear pricing and dependable availability across product ranges." },
    { title: "International Importers", text: "We guide importers through export documentation, packaging and temperature-controlled shipping for medicines sent abroad." },
    { title: "Patients & Caregivers", text: "We help families and caregivers find a specific medicine and connect them with the right supply and assistance information." },
  ],
};

export const otherPagesDefaults = {
  certBadge: "Verified & compliant",
  certStats: [
    { value: "{count}", label: "Certifications & licences" },
    { value: "2013", label: "Incorporated in Delhi" },
    { value: "ISO 9001", label: "Quality management certified" },
    { value: "IEC", label: "Authorised to import & export" },
  ],
  certLabel: "Trust, verified",
  certTitle: "Built on compliance.",
  certAccent: "Certified for quality.",
  certText: "BioZest Healthcare Pvt. Ltd. is a registered pharmaceutical supplier and exporter, operating in full compliance with the regulatory requirements of India. Our incorporation, GST, import-export (IEC) and FSSAI registrations, wholesale drug licence, together with our ISO 9001:2015 quality certification, are presented below. Select any certificate to view it in full size.",
  docsLabel: "Documentation on request",
  docsTitle: "Need documents for verification or tender submission?",
  docsText: "Our team will share the required registrations and licences promptly.",
  docsButton: "Contact our team",

  formLabel: "Get in touch",
  formTitle: "How can we help?",
  formText: "Include the medicine name, strength, quantity and destination so our team can respond to your enquiry.",
  officeLabel: "Corporate office",
  officeHours: "Open 24 hours · Export enquiries welcome",
  contactImage: "/contact-support.png",
  features: [
    { title: "24x7 Support", text: "Phone assistance round the clock for urgent requirements." },
    { title: "Worldwide Export", text: "Documentation guidance for shipments to your country." },
    { title: "Cold Chain Care", text: "Temperature-sensitive products packed and shipped with care." },
    { title: "Quality Assured", text: "Medicines sourced and supplied to rigorous quality standards." },
  ],
  mapTitle: "Find our office",

  blogTitle: "Medicine & Healthcare Insights",
  blogText: "Practical, simply explained information about medicines, treatment and staying safe.",
  blogCtaTitle: "Looking for a medicine?",
  blogCtaText: "Share your prescription with our team to check availability and price.",
};

export const pageDefaults = {
  otherPages: otherPagesDefaults,
  productPage: productPageDefaults,
  productList: productListDefaults,
  divisions: divisionDefaults,
  aboutPage: aboutPageDefaults,
  servicesPage: servicesPageDefaults,
};
export type PageKey = keyof typeof pageDefaults;

/* ---------- admin forms ---------- */

type Extra = Pick<Field, "hint" | "group" | "fields">;
const field = (type: Field["type"]) => (name: string, label: string, extra: Extra = {}): Field => ({ name, label, type, ...extra });
const text = field("text");
const area = field("textarea");
const image = field("image");
const list = (name: string, label: string, fields: Field[], extra: Extra = {}) => field("list")(name, label, { ...extra, fields });
const titleText = [text("title", "Title"), area("text", "Text")];

export const productPageForm: SingletonDef = { key: "productPage", label: "Product detail page", icon: "📄",
  hint: "Headings, buttons, pictures and default text of every product’s own page. {name}, {category}, {maker}, {ingredient}, {strength}, {pack} and {price} are replaced with each product’s own details. A product’s own pictures and text are in the “Products” list. An emptied box goes back to the original text.",
  fields: [
    text("seoTitle", "Browser tab / Google title", { group: "Google" }),
    area("seoDescription", "Google description"),

    image("patternImage", "Banner background pattern", { group: "Top banner", hint: "The banner photo itself is in “Page banners” → Products, or on each product." }),
    text("sourcedFrom", "“Sourced from” badge text", { hint: "e.g. Manufacturer Authorized Distributor. Leave empty to hide. Write it only if it is true." }),
    text("sourcedLabel", "“Sourced from” badge label"),
    text("prescriptionBadge", "Prescription badge"),
    text("availableBadge", "Available badge"),
    text("outBadge", "Out of stock badge"),
    text("quoteButton", "Quote button"),
    text("contactButton", "Contact button"),

    text("glanceTitle", "Heading – first part", { group: "“At a glance” box" }),
    text("glanceAccent", "Heading – coloured part"),
    area("glanceText", "Text under the heading"),
    text("priceOnRequest", "Shown when there is no price"),
    text("indicativeLabel", "Label under the price"),
    text("priceNote", "Extra line under the price", { hint: "e.g. All prices are inclusive of taxes" }),
    text("schemesTitle", "Schemes heading"),
    text("assistanceTitle", "Patient assistance heading"),
    area("assistanceText", "Patient assistance text"),
    text("alternativesLink", "“View alternatives” link"),
    text("descriptionTitle", "Description heading"),
    area("descriptionText", "Description when a product has none", { hint: "A sentence about something the product does not have is left out." }),

    text("onThisPage", "Side menu heading", { group: "Medicine guide – headings" }),
    text("overviewLink", "Side menu – first link"),
    text("guideLabel", "Guide small label"),
    area("guideText", "Guide introduction"),
    text("benefitsTitle", "Key benefits"),
    text("notesTitle", "Good to know"),
    text("usesTitle", "Uses"),
    text("actionTitle", "How it works"),
    text("directionsTitle", "Directions"),
    text("sideEffectsTitle", "Side effects"),
    text("safetyTitle", "Warnings"),
    text("precautionsTitle", "Precautions"),
    text("tipsTitle", "Expert tips"),
    text("allergenTitle", "Allergen"),
    text("storageTitle", "Storage"),

    area("directionsText", "Directions", { group: "Text used when a product has none" }),
    area("safetyText", "Warnings"),
    area("allergenText", "Allergen"),
    area("storageText", "Storage"),

    text("detailsTitle", "Heading", { group: "Product details box" }),
    area("strengthNote", "Note about strength"),
    area("packNote", "Note about pack size"),
    area("priceExplain", "Note about price"),
    text("specsTitle", "Specifications heading"),
    text("quoteForButton", "Quote button"),
    text("teamButton", "Contact button"),
    text("shareTitle", "Share heading"),

    text("faqsTitle", "Heading", { group: "FAQs" }),
    area("delivery", "Delivery time answer", { hint: "Used where a question below says {delivery}." }),
    list("autoFaqs", "Questions shown on every product", [text("question", "Question"), area("answer", "Answer")],
      { hint: "{uses}, {directions}, {sideEffects}, {storage}, {price} and {delivery} are filled from the product. A question is hidden when the product does not have that detail." }),
    text("referencesTitle", "References heading"),

    text("whyTitle", "Heading", { group: "“Why choose” section" }),
    area("whyIntro", "Introduction"),
    list("why", "Boxes (4 look best)", [...titleText, image("image", "Picture (optional)", { hint: "Replaces the icon. Square looks best." })]),

    text("alternativesTitle", "Same-molecule heading", { group: "Related products" }),
    text("sameMoleculeBadge", "Same-molecule card label"),
    text("relatedTitle", "Same-category heading"),
    text("relatedLink", "Same-category link"),
    text("makerTitle", "Same-maker heading"),
    text("makerLink", "Same-maker link"),

    text("readyTitle", "Heading", { group: "Bottom order box" }),
    area("readyText", "Text"),
    image("readyImage", "Background picture (optional)"),
    text("readyQuoteButton", "Quote button"),
    text("readyCallButton", "Call button"),

    text("cardAvailable", "Picture badge – available", { group: "Product cards (all product lists)" }),
    text("cardOut", "Picture badge – out of stock"),
    text("cardInStock", "Bottom status – available"),
    text("cardSold", "Bottom status – out of stock"),
    text("cardView", "View button"),
    text("cardQuote", "Quote button"),
    text("cardNoPhoto", "Shown without a picture"),
    text("cardNoPrice", "Shown without a price"),
    area("quoteMessage", "WhatsApp message of every quote button"),
  ] };

export const productListForm: SingletonDef = { key: "productList", label: "Product list pages", icon: "🛍️",
  hint: "Text of the Products page, the division pages and the category pages. Banner pictures: “Page banners”, “Divisions” and each category.",
  fields: [
    text("kicker", "Small line on the banner", { group: "Products page" }),
    area("listText", "Banner paragraph", { hint: "{count} is the number of divisions." }),
    text("listButton", "Banner button"),
    text("browseTitle", "Heading – first part"),
    text("browseAccent", "Heading – coloured part"),
    text("viewLabel", "Division card link"),
    text("enquiryLabel", "Division card link when it has no products"),

    text("groupTitle", "Heading", { group: "Division page", hint: "{division} is the division’s name." }),
    area("groupText", "Text under the heading"),
    list("stats", "Number boxes", [text("value", "Big text", { hint: "{count} is the number of products." }), text("label", "Small text")]),
    text("groupEmpty", "Text when there are no products"),
    text("groupEmptyLink", "Link after that text"),

    text("categoryTitle", "Heading – first part", { group: "Category page" }),
    text("categoryAccent", "Heading – coloured part"),
    area("categoryEmpty", "Text when there are no products"),
  ] };

export const divisionsForm: SingletonDef = { key: "divisions", label: "Divisions", icon: "🧭",
  hint: "Banner and text of each division. The square pictures of the division boxes are in “Home page” → Product range → Edit content.",
  fields: staticGroups.flatMap(g => [
    image("banner_" + g.slug, "Division page banner picture", { group: g.label, hint: "Empty: the Products banner is used." }),
    area("blurb_" + g.slug, "Short line on the Products page"),
    area("intro_" + g.slug, "Extra text on the division page (optional)", { hint: "Blank line = new paragraph." }),
  ]) };

export const aboutPageForm: SingletonDef = { key: "aboutPage", label: "About Us page", icon: "👥",
  hint: "Everything below the banner of the About Us page. The banner is in “Page banners”.",
  fields: [
    text("whoLabel", "Small label", { group: "Who we are" }),
    text("whoTitle", "Heading – first part"),
    text("whoAccent", "Heading – coloured part"),
    area("whoText", "Text", { hint: "Blank line = new paragraph." }),
    image("mainImage", "Big picture"),
    image("smallImage", "Small picture"),
    text("sinceLabel", "Badge – small text"),
    text("sinceYear", "Badge – big text"),
    field("strings")("checks", "Tick points"),
    list("credentials", "Licence boxes", [text("name", "Name"), text("detail", "Detail")]),
    text("touchButton", "Button"),
    list("stats", "Number strip", [text("value", "Number", { hint: "e.g. 13+ or Global" }), text("label", "Label")]),

    text("purposeLabel", "Small label", { group: "Mission, Vision & Values" }),
    text("purposeTitle", "Heading – first part"),
    text("purposeAccent", "Heading – coloured part"),
    area("purposeText", "Text"),
    list("purpose", "Cards", [text("letter", "Big letter"), ...titleText, area("tags", "Tags (one per line)")]),

    text("teamLabel", "Small label", { group: "Team" }),
    text("teamTitle", "Heading – first part"),
    text("teamAccent", "Heading – coloured part"),
    area("teamText", "Text"),
    list("team", "Team members", [text("name", "Name"), text("role", "Position"), image("image", "Photo", { hint: "Upright photo, 4:5." })]),

    image("eventImage", "Picture", { group: "Exhibition" }),
    text("eventTag", "Label on the picture"),
    text("eventLabel", "Small label"),
    text("eventTitle", "Heading"),
    area("eventText", "Text", { hint: "Blank line = new paragraph." }),

    text("processLabel", "Small label", { group: "Process" }),
    text("processTitle", "Heading – first part"),
    text("processAccent", "Heading – coloured part"),
    text("processEnd", "Heading – last part"),
    list("steps", "Steps", titleText),

    text("serveLabel", "Small label", { group: "Who we serve" }),
    text("serveTitle", "Heading – first part"),
    text("serveAccent", "Heading – coloured part"),
    area("serveText", "Text"),
    list("serve", "Boxes", titleText),

    text("lifeLabel", "Small label", { group: "Life at BioZest" }),
    text("lifeTitle", "Heading – first part"),
    text("lifeAccent", "Heading – coloured part"),
    area("lifeText", "Text"),
    image("lifeImage", "Wide picture"),

    text("ctaTitle", "Heading", { group: "Bottom box" }),
    area("ctaText", "Text"),
    text("ctaContact", "Contact button"),
    text("ctaCall", "Call button"),

    text("galleryKicker", "Small line on top", { group: "Corporate Gallery page", hint: "The photos are in the “Corporate Gallery” list. The team above is shown there too." }),
    text("galleryTitle", "Heading"),
    text("galleryTeamLabel", "Team – small label"),
    text("galleryTeamTitle", "Team heading – first part"),
    text("galleryTeamAccent", "Team heading – coloured part"),
  ] };

export const servicesPageForm: SingletonDef = { key: "servicesPage", label: "Services page", icon: "🚚",
  hint: "Everything below the banner of the Services page. The banner is in “Page banners”.",
  fields: [
    text("portfolioTitle", "Heading", { group: "Service portfolio" }),
    area("portfolioText", "Text"),
    list("services", "Services", [text("title", "Name"), image("image", "Picture"), area("intro", "Text"), area("points", "Points (one per line)")]),

    text("processLabel", "Small label", { group: "Process" }),
    text("processTitle", "Heading – first part"),
    text("processAccent", "Heading – coloured part"),
    area("processText", "Text"),
    list("steps", "Steps", titleText),

    text("serveLabel", "Small label", { group: "Who we serve" }),
    text("serveTitle", "Heading – first part"),
    text("serveAccent", "Heading – coloured part"),
    area("serveText", "Text"),
    list("serve", "Boxes", titleText),
  ] };

export const otherPagesForm: SingletonDef = { key: "otherPages", label: "Certificates, Contact & Blogs text", icon: "🗒️",
  hint: "Banners are in “Page banners”. The certificates and articles themselves are in their own lists.",
  fields: [
    text("certBadge", "Banner badge", { group: "Certificates page" }),
    list("certStats", "Highlight boxes (4 look best)", [text("value", "Big text", { hint: "{count} is the number of certificates." }), text("label", "Small text")]),
    text("certLabel", "Small label"),
    text("certTitle", "Heading – first part"),
    text("certAccent", "Heading – coloured part"),
    area("certText", "Text"),
    text("docsLabel", "Bottom box – small label"),
    text("docsTitle", "Bottom box – heading"),
    area("docsText", "Bottom box – text"),
    text("docsButton", "Bottom box – button"),

    text("formLabel", "Form – small label", { group: "Contact Us page" }),
    text("formTitle", "Form – heading"),
    area("formText", "Form – text"),
    text("officeLabel", "Office box – small label"),
    text("officeHours", "Office box – opening hours"),
    image("contactImage", "Office box – photo"),
    list("features", "Strip of 4 points", titleText),
    text("mapTitle", "Map heading"),

    text("blogTitle", "Heading", { group: "Blogs page" }),
    area("blogText", "Text under the heading"),
    text("blogCtaTitle", "Box after the articles – heading"),
    area("blogCtaText", "Box after the articles – text"),
  ] };
