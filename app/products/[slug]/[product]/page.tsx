import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../../components/Navbar";
import CoriosurgeGallery from "../../CoriosurgeGallery";
import styles from "../../page.module.css";
import ProductTile, { quoteHref, spec } from "../../ProductTile";
import { getAllProducts, getBanners, getCategory, getMolecule, getProductPage, getProducts, type Molecule } from "@/lib/data";
import { compositionsOf } from "@/lib/molecule";
import { moleculeInfo } from "@/lib/moleculeInfo";
import { slugify } from "@/lib/schema";

type Params = Promise<{ slug: string; product: string }>;

async function find(params: Params) {
  const { slug, product } = await params;
  const [found, products] = await Promise.all([getCategory(slug), getProducts(slug)]);
  const item = products.find(p => p.slug === product);
  return found && item ? { category: found.category, item, products } : null;
}

export async function generateMetadata({ params }: { params: Params }) {
  const data = await find(params);
  if (!data) return { title: "Product not found" };
  const { item } = data;
  return {
    title: `${item.name} - Price, Uses & Details | BioZest Healthcare`,
    description: `${item.name}: composition, pack size, uses, safety information and enquiry from BioZest Healthcare, New Delhi.`,
  };
}

export default function ProductPage({ params }: { params: Params }) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#fdf9f7] pt-[var(--nav-height)] pb-16 text-wine">
        <Suspense fallback={<div className="min-h-[60dvh]" aria-busy="true" />}>
          <Details params={params} />
        </Suspense>
      </main>
    </>
  );
}

const panel = "scroll-mt-32 rounded-2xl border border-line bg-white p-5 sm:p-7";
const heading = "text-2xl font-semibold tracking-tight";

async function Details({ params }: { params: Params }) {
  const data = await find(params);
  if (!data) notFound();
  const { category, item, products } = data;

  // products without a "Composition" line are matched through their category name
  const composition = compositionsOf(item.specs)[0];
  const key = composition ? slugify(composition) : Object.keys(moleculeInfo).find(k => category.slug.startsWith(k));
  const listed = composition && key ? await getMolecule(key) : null;
  const molecule: Partial<Molecule> | undefined = listed?.info ?? (key ? moleculeInfo[key] : undefined);

  const photo = item.images.find(src => src === "/catalogue/zesdol-tube.webp") || item.image || item.images.find(Boolean);
  const mrp = item.mrp?.trim() || spec(item.specs, /^m\.?r\.?p\.?$/i);
  const price = spec(item.specs, /price/i);
  const scheme = spec(item.specs, /^(available schemes?|patient assistance program(?:me)?|pap)$/i);
  const parsePrice = (value?: string) => value?.replace(/,/g, "").trim().match(/^(?:₹|rs\.?|inr)?\s*(\d+(?:\.\d+)?)\s*(.*)$/i);
  const current = parsePrice(price);
  const retail = parsePrice(mrp);
  const discount = current && retail && Number(current[1]) > 0 && Number(retail[1]) > Number(current[1])
    && current[2].toLowerCase() === retail[2].toLowerCase()
    ? Math.floor(100 * (1 - Number(current[1]) / Number(retail[1]))) : 0;
  const maker = spec(item.specs, /manufactur|marketed|company/i);
  const prescription = spec(item.specs, /prescription/i);
  const [page, banners] = await Promise.all([getProductPage(), getBanners()]);
  const views = [...new Set([item.image, ...item.images].filter(Boolean))]
    .map((src, i) => ({ src, label: `${item.name} – photo ${i + 1}` }));
  const out = item.availability === "out";
  const strength = spec(item.specs, /^strength$/i);
  const form = spec(item.specs, /^(product )?form$/i);
  const pack = spec(item.specs, /^pack(aging)?( size)?$/i) ?? spec(item.specs, /packag/i);
  const ingredient = composition ?? spec(item.specs, /composition/i);
  const lines = (t?: string) => (t ?? "").split("\n").map(x => x.trim()).filter(Boolean);
  const join = (...parts: (string | undefined)[]) => parts.filter(x => x?.trim()).join("\n\n");

  // what the admin wrote for this product comes first, then the molecule's text, then a general line
  const uses = item.uses || molecule?.uses;
  const directions = item.directions || molecule?.administration || "Use exactly as prescribed by your doctor and follow the instructions on the pack.";
  const sideEffects = item.sideEffects || molecule?.sideEffects;
  const safety = item.safety || join(molecule?.warnings, molecule?.precautions) || "Tell your doctor about your medical conditions, allergies and all other medicines before using this product.";
  const storage = item.storage || (spec(item.specs, /storage/i) ? `${spec(item.specs, /storage/i)}. Keep in the original pack, away from children.` : "Store as directed on the product label, in the original pack and away from children.");
  const benefits = lines(item.keyBenefits).length ? lines(item.keyBenefits) : [
    uses && `Used for: ${uses}`,
    molecule?.overview,
    (form || strength) && `Supplied as ${[strength, form].filter(Boolean).join(" ")}${pack ? `, pack: ${pack}` : ""}.`,
  ].filter(Boolean) as string[];
  const goodToKnow = lines(item.goodToKnow).length ? lines(item.goodToKnow) : [
    "Use only on the advice of a registered medical practitioner.",
    "Check the batch number, expiry date and pack seal when you receive it.",
    "Do not change the dose or stop treatment without talking to your doctor.",
    storage,
  ];
  const allergen = item.allergen || `Do not use if you are allergic to ${ingredient ?? "any ingredient of this product"}${ingredient ? " or any other ingredient in this product" : ""}. See the pack leaflet for the full list of ingredients.`;

  const sections = ([
    ["uses", "Uses", uses],
    ["directions", "Directions for Use", directions],
    ["side-effects", "Side Effects", sideEffects],
    ["safety", "Safety Information", safety],
    ["expert-tips", "Expert Tips", molecule?.tips],
    ["allergen", "Allergen Information", allergen],
    ["storage", "Storage", storage],
  ] as [string, string, string | undefined][]).filter(s => s[2]?.trim());

  const faqs = [
    ...(item.faqs ?? []).filter(f => f.question && f.answer),
    ...(molecule?.faqs ?? []).filter(f => f.question && f.answer),
    ...(uses ? [{ question: `What is ${item.name} used for?`, answer: uses }] : []),
    { question: `How do I take ${item.name}?`, answer: directions },
    ...(sideEffects ? [{ question: "What side effects should I watch for?", answer: sideEffects + " Contact your doctor if any side effect is severe or does not go away." }] : []),
    { question: `Where can I get ${item.name}?`, answer: "Send us an enquiry on WhatsApp or through the contact page. Our team will confirm availability, batch expiry and delivery details." },
    ...(price ? [{ question: `What is the price of ${item.name}?`, answer: `The indicative price is ${price}. Prices can change with batch and quantity, so please request a quote for the current price.` }] : []),
    { question: "How should I store it at home?", answer: storage },
    { question: "Can I take it with other medicines?", answer: "Some medicines can affect each other. Give your doctor or pharmacist a full list of your medicines, including supplements, before using it." },
    { question: "Is it safe during pregnancy or breastfeeding?", answer: "Tell your doctor if you are pregnant, planning a pregnancy or breastfeeding. Use it only if your doctor advises it." },
    { question: "How long does delivery take?", answer: page.delivery },
    { question: "Do I need a prescription?", answer: "Prescription medicines are supplied only against a valid prescription from a registered medical practitioner." },
  ];

  const all = await getAllProducts();
  const self = (p: { category: string; slug: string }) => p.category === category.slug && p.slug === item.slug;
  // one card per product name, even when it is listed in several categories
  const seen = new Set([item.name]);
  const unique = <T extends { name: string }>(list: T[]) => list.filter(p => !seen.has(p.name) && seen.add(p.name));
  const alternatives = composition ? unique(all.filter(p => !self(p) && compositionsOf(p.specs).some(c => slugify(c) === key))).slice(0, 4) : [];
  const sameCategory = unique(products.map(p => ({ ...p, category: category.slug }))).slice(0, 4);
  const sameMaker = maker ? unique(all.filter(p => spec(p.specs, /manufactur|marketed|company/i) === maker)).slice(0, 4) : [];
  const lists = [
    { title: "Alternative Medicines with Same Molecule", list: alternatives, badges: ["Substitute", "Same Molecule"], more: key ? "/search/" + key : "", moreText: `View all alternatives with ${ingredient}`, note: "Important: alternative medicines may differ in strength or form. Consult your healthcare provider before switching." },
    { title: `Related ${category.label}`, list: sameCategory, badges: undefined, more: "/products/" + category.slug, moreText: `View all ${category.label}`, note: "" },
    { title: `More from ${maker}`, list: sameMaker, badges: undefined, more: maker ? "/search/" + encodeURIComponent(maker.toLowerCase()) : "", moreText: `View all from ${maker}`, note: "" },
  ].filter(l => l.list.length > 0);

  const nav = [["benefits", "Key Benefits"], ["description", "Product Info"], ["directions", "Usage & Safety"], ["details", "Price & Details"], ["faqs", "FAQs"]];

  return (
    <>
      <section aria-labelledby="product-title" className="relative isolate overflow-hidden bg-linear-to-br from-[#230507] via-[#4a0f19] to-[#7c2333] text-white"
        style={banners.productsImage ? { background: `linear-gradient(115deg, #230507ee, #4a0f19b3), url(${banners.productsImage}) center / cover` } : undefined}>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[url('/images/footer-molecules.svg')] bg-[length:165px] opacity-30" />
        <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-4 pt-7 pb-20 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:pt-14 lg:pb-28">
          <div className="min-w-0">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-white/70">
              <Link href="/" className="flex items-center gap-1.5 hover:text-white">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3 2 12h3v8h5v-5h4v5h5v-8h3z" /></svg>Home
              </Link>
              <span aria-hidden="true">›</span>
              <Link href="/products" className="hover:text-white">Products</Link>
              <span aria-hidden="true">›</span>
              <Link prefetch={false} href={"/products/" + category.slug} className="hover:text-white">{category.label}</Link>
              <span aria-hidden="true">›</span>
              <span className="font-semibold text-white">{item.name}</span>
            </nav>

            <span aria-hidden="true" className="mt-8 block h-1 w-24 rounded-full bg-linear-to-r from-[#ff6b7d] to-[#ffd9a8]" />
            {maker && <p className="mt-8 text-sm font-bold tracking-wide text-[#ff9fab] uppercase">{maker}</p>}
            <h1 id="product-title" className="mt-3 text-4xl leading-[1.1] font-bold tracking-tight sm:text-5xl">{item.name}</h1>
            {strength && <p className="mt-3 text-xl text-white/85">{strength}</p>}
            {item.description && <p className="mt-4 line-clamp-3 max-w-xl leading-7 text-white/75">{item.description}</p>}
            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-semibold">
                {page.sourcedFrom && (
                  <p className="flex items-center gap-3 rounded-xl bg-white px-4 py-2 text-wine">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1f8a4c" strokeWidth="2.2" aria-hidden="true"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" /></svg>
                    <span><span className="block text-[11px] font-bold tracking-wide text-[#1f8a4c] uppercase">Sourced from:</span><span className="text-sm font-semibold">{page.sourcedFrom}</span></span>
                  </p>
                )}
                {prescription && <p className="flex items-center gap-2 rounded-full bg-[#fdf0cd] px-4 py-2.5 text-sm font-bold text-[#7a5200]"><span aria-hidden="true">℞</span>Prescription Required</p>}
                <span className={"shrink-0 rounded-full px-3 py-1.5 text-white " + (out ? "bg-[#8a6a6c]" : "bg-[#1f8a4c]")}>{out ? "Out of stock" : "✓ Available"}</span>
            </div>
            <div className="mt-7 flex flex-wrap gap-3 text-sm font-semibold">
              <a href={quoteHref(item.name)} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-white px-7 py-3.5 text-wine transition hover:-translate-y-0.5 hover:shadow-lg">Request Quote</a>
              <Link href="/contact" className="rounded-lg border border-white/50 px-7 py-3.5 transition hover:-translate-y-0.5 hover:bg-white/10">Contact Us</Link>
            </div>
          </div>

          {photo && (
            <div className="mx-auto w-full max-w-[360px] lg:mr-0 lg:max-w-[410px]">
              <CoriosurgeGallery views={[{ src: photo, label: item.name }]} simulateAngle={false} />
            </div>
          )}
        </div>
        <svg aria-hidden="true" viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-10 w-full text-[#fdf9f7] sm:h-16">
          <path fill="currentColor" d="M0 44C240 4 480 0 720 26s500 46 720 10v44H0Z" />
        </svg>
      </section>

      <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
      <header className={`${styles.rangeIntro} mx-auto max-w-4xl py-8 text-center text-wine sm:py-12`}>
        <h2 className="text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl lg:text-[2.625rem]">
          {item.name} <span className="text-brand">at a glance</span>
        </h2>
        <div aria-hidden="true" className="mx-auto my-4 h-1 w-24 rounded-full bg-linear-to-r from-brand via-[#c05460] to-[#dfa96d]" />
        <p className="mx-auto max-w-xl text-base leading-relaxed text-pretty text-muted sm:text-lg">
          Review product details below. Our team can confirm current pricing, availability and delivery options.
        </p>
      </header>

      <section aria-labelledby="pack-title" className="rounded-3xl border border-line bg-white p-5 shadow-[0_12px_44px_#400c1509] sm:p-8 lg:p-10">
        <div className={`grid items-start gap-7 lg:gap-12 ${views.length ? "md:grid-cols-2" : ""}`}>
          {views.length > 0 && (
            <div className="mx-auto w-full max-w-[560px] min-w-0 md:sticky md:top-[calc(var(--nav-height)+1rem)] [&>div]:border [&>div]:border-line [&>div]:shadow-none">
              <CoriosurgeGallery key={item.slug} views={views} simulateAngle={false} />
            </div>
          )}
          <div className="min-w-0 space-y-5 [overflow-wrap:anywhere]">
            <div>
              <h3 id="pack-title" className="text-2xl font-bold tracking-tight text-wine lg:text-3xl">{item.name}</h3>
              {maker && <p className="mt-1 text-muted">By {maker}</p>}
            </div>
            <div>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <p className="text-2xl font-bold text-brand lg:text-3xl">{price || (mrp ? `MRP ${mrp}` : "Price on request")}</p>
                {price && mrp && price !== mrp && <span className="text-muted">MRP {discount ? <s>{mrp}</s> : mrp}</span>}
              </div>
              {discount > 0 && <span className="mt-2 inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">Save {discount}% off MRP</span>}
              {price && <p className="mt-2 text-sm text-muted">Indicative price{page.priceNote && ` · ${page.priceNote}`}</p>}
            </div>
            {(strength || pack || form || prescription || ingredient) && (
              <dl className="grid grid-cols-2 gap-3 text-wine">
                {[[ "Strength", strength ], [ "Pack size", pack ], [ "Form", form ], [ "Prescription", prescription ]].map(([label, value]) => value && (
                  <div key={label} className="rounded-xl bg-[#f8f6f5] p-4 odd:last:col-span-full">
                    <dt className="text-xs font-medium text-muted">{label}</dt>
                    <dd className="mt-1 font-semibold">{value}</dd>
                  </div>
                ))}
                {ingredient && <div className="col-span-full rounded-xl border border-blue-100 bg-blue-50/60 p-4 text-blue-950">
                  <dt className="text-sm font-semibold">Active ingredient / Salt</dt>
                  <dd className="mt-1">{ingredient}</dd>
                </div>}
              </dl>
            )}
            <aside className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-emerald-950">
              <h4 className="text-sm font-bold">{scheme ? "Available Schemes" : "Patient Assistance"}</h4>
              <p className="mt-1 text-sm leading-6">{scheme || `Ask our team whether a patient assistance program is available for ${item.name} and what documents you may need.`}</p>
            </aside>
            <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
              <a href={quoteHref(item.name)} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-brand px-5 py-3 text-white hover:bg-wine">Request Quote</a>
              <Link href="/contact" className="rounded-xl border border-line px-5 py-3 hover:border-brand">Contact Us</Link>
              {alternatives.length > 0 && <a href="#alternatives" className="py-2 text-brand underline underline-offset-4">View Alternatives</a>}
            </div>
          </div>
        </div>
        <div id="description" className="mt-8 scroll-mt-32 border-t border-line pt-6">
          <h3 className={heading}>Product Description</h3>
          {item.description?.split(/\n\s*\n/).map((t, i) => <p key={i} className="mt-3 leading-7 whitespace-pre-line text-muted">{t}</p>)}
          {molecule?.background && <p className="mt-3 leading-7 whitespace-pre-line text-muted">{molecule.background}</p>}
          {!item.description && !molecule?.background && <p className="mt-3 text-muted">Contact our team for more information about {item.name}.</p>}
        </div>
      </section>
      <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-2 text-sm font-semibold">
        {nav.map(([id, title]) => <a key={id} href={"#" + id} className="rounded-full border border-line bg-white px-4 py-2 hover:border-brand">{title}</a>)}
      </nav>

      <div className="mt-6 space-y-5">
        <section id="benefits" className={panel}>
          <h2 className={heading}>Key Benefits</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-muted">{benefits.map((t, i) => <li key={i}>{t}</li>)}</ul>
        </section>

        {ingredient && (
          <section className={panel}>
            <h2 className={heading}>Active Ingredient</h2>
            <p className="mt-3 leading-7 text-muted"><strong className="text-wine">{ingredient}</strong>{molecule?.overview ? ". " + molecule.overview : ""}</p>
          </section>
        )}

        <section className={panel}>
          <h2 className={heading}>Good to Know</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-muted">{goodToKnow.map((t, i) => <li key={i}>{t}</li>)}</ul>
        </section>

        {sections.map(([id, title, text]) => (
          <section key={id} id={id} className={panel}>
            <h2 className={heading}>{title}</h2>
            {text!.split(/\n\s*\n/).map((t, i) => <p key={i} className="mt-3 leading-7 whitespace-pre-line text-muted">{t}</p>)}
          </section>
        ))}

        <section id="details" className={panel}>
          <h2 className={heading}>Product Information</h2>
          <dl className="mt-4 divide-y divide-line text-sm">
            {item.specs.map(([label, value], i) => (
              <div key={label + i} className="grid grid-cols-[40%_1fr] gap-4 py-3 sm:grid-cols-[25%_1fr]">
                <dt className="font-semibold">{label}</dt>
                <dd className="min-w-0 wrap-anywhere text-muted">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className={panel + " flex flex-wrap items-center gap-3 text-sm font-semibold"}>
            <a href={quoteHref(item.name)} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-brand px-6 py-3 text-white hover:bg-wine">Request Quote for {item.name}</a>
            <Link href="/contact" className="rounded-xl border border-line px-6 py-3 hover:border-brand">Contact Our Team</Link>
        </div>

        <section id="faqs" className={panel}>
          <h2 className={heading}>Frequently Asked Questions</h2>
          {faqs.map((f, i) => (
            <details key={i} className="mt-3 rounded-xl border border-line p-4">
              <summary className="cursor-pointer font-semibold">{f.question}</summary>
              <p className="mt-3 leading-7 whitespace-pre-line text-muted">{f.answer}</p>
            </details>
          ))}
        </section>
      </div>

      <section className="mt-12">
        <h2 className={heading}>Why Choose {item.name}?</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {page.why.map((w, i) => (
            <li key={i} className="rounded-2xl border border-line bg-white p-5">
              <h3 className="font-semibold text-brand">{w.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{w.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {lists.map(l => (
        <section key={l.title} id={l.badges ? "alternatives" : undefined} className="mt-12 scroll-mt-32">
          <h2 className={heading}>{l.title}</h2>
          <ul className="mt-5 flex flex-wrap gap-6">
            {l.list.map(p => <ProductTile key={p.category + p.slug} product={p} category={p.category} badges={l.badges} />)}
          </ul>
          {l.more && <Link prefetch={false} href={l.more} className="mt-4 inline-block text-sm font-semibold underline underline-offset-4">{l.moreText}</Link>}
          {l.note && <p className="mt-2 text-sm text-muted">{l.note}</p>}
        </section>
      ))}

      <p className="mt-10 text-sm text-muted">{page.disclaimer}</p>

      <aside className="mt-12 rounded-3xl bg-brand p-6 text-white sm:p-9">
        <h2 className="text-2xl font-semibold">Ready to order {item.name}?</h2>
        <p className="mt-1 text-sm text-white/85">Ask our team about availability, pack sizes and pricing.</p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
          <a href={quoteHref(item.name)} target="_blank" rel="noopener noreferrer" className="rounded-full bg-white px-6 py-3 text-wine">Get a quote ↗</a>
          <a href="tel:+919999501258" className="rounded-full border border-white/50 px-6 py-3">Call us</a>
        </div>
      </aside>
      </div>
    </>
  );
}


