// Built-in content. The site uses these until an item is edited in the admin panel
// (the first admin visit copies them into MongoDB so they can be edited / deleted).
import { staticGroups } from "../app/products/data";

export const defaultTestimonials = [
  {
    quote:
      "Quick delivery and helpful support from the team. A positive customer service experience.",
    name: "Annu Kumari",
    location: "Delhi",
    country: "India",
  },
  {
    quote:
      "A positive service experience with prompt assistance, timely delivery and reasonable pricing.",
    name: "Johny",
    location: "Faridabad, Haryana",
    country: "India",
  },
  {
    quote:
      "The team handled the order efficiently and provided helpful assistance throughout the process. Neelam was cooperative and supportive.",
    name: "Koushik Mandaa",
    location: "Kolkata, West Bengal",
    country: "India",
  },
  {
    quote:
      "Helpful communication and affordable medicine prices. The assistance provided by the team was appreciated.",
    name: "Saran Pradhan",
    location: "Lucknow, Uttar Pradesh",
    country: "India",
  },
  {
    quote:
      "Professional staff, timely delivery and helpful customer coordination contributed to a positive purchasing experience.",
    name: "Gaurav",
    location: "Delhi",
    country: "India",
  },
  {
    quote:
      "Responsive communication, efficient delivery and good cooperation from the team throughout the ordering process.",
    name: "Sunil Kumar",
    location: "Ambala, Haryana",
    country: "India",
  },
  {
    quote:
      "Timely delivery and helpful assistance from the staff throughout the ordering process made for a positive experience.",
    name: "Teena Rani",
    location: "Haridwar, Uttarakhand",
    country: "India",
  },
  {
    quote:
      "Satisfied with the deal and the helpful assistance provided by Shalu during the purchasing process.",
    name: "Sukhwinder",
    location: "Ludhiana, Punjab",
    country: "India",
  },
  {
    quote:
      "A positive experience across multiple orders, with consistent customer service, helpful communication and timely delivery.",
    name: "Md Alle Mustafa",
    location: "Faridabad, Haryana",
    country: "India",
  },
  {
    quote:
      "Prompt responses, attentive customer support and competitive pricing. The assistance provided by the team was appreciated.",
    name: "Khageshwar Patel",
    location: "Jashpurnagar, Chhattisgarh",
    country: "India",
  },
  {
    quote:
      "Quick and dependable delivery service, including delivery to distant locations. A positive experience with the delivery process.",
    name: "Prashant",
    location: "New Delhi",
    country: "India",
  },
  {
    quote:
      "Reasonable pricing, proper packaging and timely delivery, along with responsive customer support during the ordering process.",
    name: "Umesh",
    location: "Belagavi, Karnataka",
    country: "India",
  },
] as { quote: string; name: string; location: string; country: string }[];

export const defaultFaqs = [
  { question: "Which medicines does BioZest supply?", answer: "We supply oncology medicines, antibiotics and infusion products such as human albumin solutions. Our range includes tablets, capsules and injections." },
  { question: "How can I check availability and get a quote?", answer: "Use the enquiry form below to share the medicine name, strength, dosage form, quantity and delivery location. If you need a particular brand or pack size, include that too." },
  { question: "Can BioZest export medicines to my country?", answer: "We handle export enquiries from hospitals, distributors and importers. Send us the product details and destination country so we can check availability and discuss the documents needed for your shipment." },
  { question: "What if my order needs refrigerated shipping?", answer: "Mention the product and its storage requirements in your enquiry. Our team can discuss packaging, transit times and cold chain arrangements for your destination before you order." },
];

export const defaultCertificates = [
  { slug: "incorporation", title: "Certificate of Incorporation", authority: "Ministry of Corporate Affairs", idLabel: "CIN", idValue: "U24100DL2013PTC260776", note: "Incorporated on 23 November 2013, Delhi.", image: "/certificates/incorporation.webp" },
  { slug: "gst", title: "GST Registration Certificate", authority: "Government of India · GST", idLabel: "GSTIN", idValue: "07AAFCB7330L1ZK", note: "Regular registration, valid from 01 July 2017.", image: "/certificates/gst.webp" },
  { slug: "iec", title: "Importer-Exporter Code (IEC)", authority: "Directorate General of Foreign Trade", idLabel: "IEC", idValue: "AAFCB7330L", note: "Issued 13 May 2023.", image: "/certificates/iec.webp" },
  { slug: "fssai", title: "FSSAI Registration", authority: "Food Safety and Standards Authority of India", idLabel: "Registration No.", idValue: "23325001004405", note: "Wholesaler & distributor. Valid up to 23 September 2031.", image: "/certificates/fssai.webp" },
  { slug: "iso-9001", title: "ISO 9001:2015", authority: "International Benchmarking & Certifications", idLabel: "Certificate No.", idValue: "QM/2611BE/4216", note: "Quality Management System. Valid up to 03 November 2029.", image: "/certificates/iso-9001.webp" },
  { slug: "drug-licence", title: "Wholesale Drug Licence (Form 20B)", authority: "Drugs Control Department · Govt. of NCT of Delhi", idLabel: "Licence No.", idValue: "WLF20B2024DL000867", note: "Issued 22 May 2026. Valid up to 21 May 2031.", image: "/certificates/drug-licence.webp" },
  { slug: "trademark-invacal", title: "Trade Mark Registration · Invacal", authority: "Trade Marks Registry · Government of India", idLabel: "Trade Mark No.", idValue: "5647275", note: "Class 5 pharmaceuticals, registered as of 14 October 2022.", image: "/certificates/trademark-invacal.webp" },
  { slug: "indian-icon-2024", title: "Indian Icon of the Year 2024", authority: "Plugin PR & Marketing Group", idLabel: "Awarded to", idValue: "Mr. Ved Prakash", note: "Certificate of Excellence: Best Healthcare Service Provider & Quality Products Supplier.", image: "/certificates/indian-icon-2024.webp" },
];

export const defaultHero = {
  eyebrow: "Established 2013 · New Delhi, India",
  line1: "Quality Medicines,",
  accent: "Within Reach.",
  rotatorLabel: "Explore",
  text: "We supply and export medicines, vaccines and medical devices. Explore our range by division, from oncology and cardiology to diabetes care and women’s health.",
  primaryButton: "Send Enquiry",
  secondaryButton: "About Us",
  video: "/images/hero-video.mp4",
  welcomeMessage: "Welcome to BioZest Healthcare Private Limited",
};

export const defaultHighlights = {
  items: [
    { title: "High Quality Standards", description: "Careful checks from sourcing to dispatch." },
    { title: "Innovative Formulations", description: "Medicine options for evolving care needs." },
    { title: "Patient Focused", description: "Patient needs guide our work." },
    { title: "Affordable Healthcare", description: "Fair pricing for essential medicines." },
    { title: "Timely Delivery", description: "We plan deliveries around your schedule." },
  ],
};

export const defaultSettings = {
  logo: "/images/biozest-logo-new.png",
  favicon: "",
  siteTitle: "BioZest Healthcare Pvt. Ltd.",
  siteDescription: "BioZest Healthcare supplies and exports pharmaceutical tablets, capsules and injections from New Delhi, India.",
  footerAbout: "BioZest Healthcare is a New Delhi based trader, distributor and exporter of pharmaceutical medicines, established in 2013. We source a wide range of injections, tablets and capsules and supply them to hospitals, pharmacies, distributors and international buyers.",
  contactPerson: "Ved Prakash",
  address: "Unit No. 101, First Floor, DDA Service Centre, Above Muthoot Finance, Aggrawal Arcade, Sector 5, Rohini, Delhi – 110085, India",
  phone1: "+91 99995 01258",
  phone2: "+91 84485 55626",
  email: "biozesthelthcare@gmail.com",
  supportLine: "Customer care: 24x7 support",
  linkedin: "",
  facebook: "",
  instagram: "",
  youtube: "",
};


export const homeSectionOrder = ["hero", "highlights", "range", "about", "wellness", "why", "reach", "faq", "contact", "testimonials"];

export const homeDefaults = {
  range: {
    label: "Our Products",
    title: "Explore our pharmaceutical range",
    text: "Browse medicines by category to find product names, available strengths and pack sizes.",
    button: "View All Products",
    items: [
      { name: "Anticancer Injections", image: "/range-oncology.webp" },
      { name: "Antibiotic Injections", image: "/range-antibiotic.webp" },
      { name: "Antifungal Medicines", image: "/range-antifungal.webp" },
      { name: "Pharmaceutical Injections", image: "/range-pharma.webp" },
    ],
    // picture of each division box (image_oncology, image_cardiology, …)
    ...Object.fromEntries(staticGroups.map(g => ["image_" + g.slug, `/divisions/${g.slug}.webp`])),
  },
  about: {
    label: "About Us",
    title: "BioZest Healthcare",
    text: "We help hospitals and distributors source medicines from India. Our New Delhi team checks availability, confirms pack sizes and arranges export paperwork.",
    button: "Our Mission",
    image: "/healthcare-banner.webp",
    facts: [
      { title: "2013", detail: "Year established" },
      { title: "New Delhi", detail: "Head office, India" },
      { title: "Global supply", detail: "Pharmaceutical exports" },
    ],
  },
  wellness: {
    label: "Health & Wellness",
    title: "Healthy choices for a brighter tomorrow",
    text: "See how our team helps hospitals, distributors and families get the medicines they need.",
    button: "Learn More",
    image: "/family-wellness.webp",
    benefits: ["Better Health", "Stronger Families", "Healthier Communities"],
  },
  why: {
    pill: "Who We Are",
    title: "From New Delhi to",
    titleAccent: "global markets",
    text: "BioZest Healthcare supplies tablets, capsules and injections to hospitals and pharmaceutical distributors. Our team helps buyers confirm availability and arrange export documentation.",
    meterLabel: "Customer Satisfaction",
    meterValue: 99,
    stats: [
      { value: 100, suffix: "%", label: "On-Time Delivery" },
      { value: 24, suffix: "/7", label: "Team Support" },
    ],
    button: "Explore Molecules",
    callLabel: "Call BioZest",
    image: "/images/pharma-team.png",
  },
  reach: {
    title: "Our Reach",
    subtitle: "Supplying medicines to buyers in many countries",
    indiaTitle: "India",
    indiaText: "BioZest Healthcare is based in New Delhi. Since 2013 we have supplied tablets, capsules and injections to hospitals and pharmaceutical distributors across India, with a focus on quality medicines at affordable prices.",
    intlTitle: "International",
    intlText: "We export to Peru, Ecuador, Guyana, Italy, Luxembourg, Armenia, Afghanistan, Iran, Qatar, Kuwait, Dubai, Thailand, Singapore and Papua New Guinea. Availability is confirmed for each market on enquiry.",
  },
  faq: {
    pill: "Frequently Asked Questions",
    title: "Medicine supply and",
    titleAccent: "export enquiries",
    badge: "FAQ",
    helpText: "Still have questions?",
    image: "/images/faq-pharmacist.webp",
  },
  contact: {
    pill: "Get in touch",
    title: "Talk to our",
    titleAccent: "pharma team",
    text: "Speak with us about medicine availability, pricing, cold chain and export requirements. Our team replies quickly.",
    points: ["Medicine availability and pricing", "Export documentation guidance", "Cold chain and packaging support"],
    callLabel: "Call anytime",
    availability: "Available 24 hours · Export enquiries welcome",
  },
  testimonials: {
    label: "What our customers say",
    title: "Real People. Real Health Journeys.",
  },
};
export type HomeKey = keyof typeof homeDefaults;

export const defaultBanners = {
  aboutImage: "/about-banner.webp", aboutTitle: "About Us", aboutText: "Quality pharmaceuticals, delivered worldwide.",
  servicesImage: "/about-banner.webp", servicesTitle: "Services", servicesText: "Medicine sourcing, supply and export support.",
  certificatesImage: "/about-banner.webp", certificatesTitle: "Certificates", certificatesAccent: "& Licenses", certificatesText: "Registered, compliant and quality certified.",
  moleculesImage: "/about-banner.webp", moleculesTitle: "Molecules", moleculesAccent: "Directory", moleculesText: "Browse active ingredients by name or first letter.",
  contactImage: "/about-banner.webp", contactTitle: "Contact Us", contactText: "Ask about medicine availability, pricing or international shipping.",
  productsImage: "", productsTitle: "Products",
};

// General ingredient index, independent of product availability.
export const defaultMolecules = [
  "Abemaciclib", "Abiraterone acetate", "Adalimumab", "Anastrozole",
  "Bevacizumab", "Bortezomib", "Capecitabine", "Carboplatin", "Cisplatin",
  "Darbepoetin alfa", "Denosumab", "Docetaxel", "Doxorubicin",
  "Erlotinib", "Exemestane", "Filgrastim", "Fluorouracil", "Goserelin acetate",
  "Hydroxyurea", "Imatinib", "Irinotecan", "Letrozole", "Methotrexate",
  "Nivolumab", "Olaparib", "Oxaliplatin", "Paclitaxel", "Pembrolizumab",
  "Rituximab", "Sorafenib", "Tamoxifen", "Trastuzumab", "Vincristine", "Zoledronic acid",
].map(name => ({ name }));

export const defaultProductPage = {
  sourcedFrom: "",
  priceNote: "",
  whyIntro: "From checking the pack and batch details to arranging delivery, our team can help you plan your order.",
  why: [
    { title: "Genuine Sourcing", text: "Products are supplied in the manufacturer's original pack with batch and expiry details." },
    { title: "Quality Checks", text: "Ask us for the batch number and expiry date before you confirm your order." },
    { title: "Delivery Support", text: "Supply and export from New Delhi, with delivery options confirmed for your location." },
    { title: "Expert Support", text: "Our team helps with availability, pack sizes and pricing enquiries." },
  ],
  delivery: "Delivery time depends on your location and stock. Our team confirms the expected date before you place the order.",
  disclaimer: "This information is for general awareness only and is not medical advice. Always read the product label and consult a qualified doctor before using any medicine.",
};
