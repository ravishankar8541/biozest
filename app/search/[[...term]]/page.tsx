import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import ProductTile from "../../products/ProductTile";
import { getAllProducts, getGroups, getMolecules, getSettings } from "@/lib/data";
import { waHref } from "@/lib/contact";
import { slugify } from "@/lib/schema";
import { compositionsOf } from "@/lib/molecule";
import { unsegment } from "@/lib/urls";

export const metadata = { title: "Search | BioZest Healthcare", robots: { index: false } };

type Params = Promise<{ term?: string[] }>;
type Query = Promise<{ type?: string | string[] }>;

export default function Search({ params, searchParams }: { params: Params; searchParams: Query }) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#fffbfb] pb-20 pt-[var(--nav-height)] text-wine">
        <Suspense fallback={<p role="status" className="p-10 text-center">Searching…</p>}>
          <Results params={params} searchParams={searchParams} />
        </Suspense>
      </main>
    </>
  );
}

async function Results({ params, searchParams }: { params: Params; searchParams: Query }) {
  const term = (await params).term ?? [];
  if (term.length > 1) notFound();
  const text = unsegment(term[0]).trim().slice(0, 100);
  const [all, groups, molecules, { phone1 }] = await Promise.all([getAllProducts(), getGroups(), getMolecules(), getSettings()]);
  // a molecule's address ("abiraterone-acetate") shows its proper name
  const known = text ? molecules.find(m => slugify(m) === slugify(text)) : undefined;
  const q = known ?? text;
  const needle = q.toLowerCase();
  const asked = (await searchParams).type;
  const type = asked === "products" || asked === "molecules" ? asked : "all";
  const labels = new Map(groups.flatMap(g => g.items.map(c => [c.slug, c.label] as const)));

  const products = needle ? all.filter(p =>
    [p.name, labels.get(p.category) ?? "", ...p.specs.map(s => s[1]), ...compositionsOf(p.specs)].join(" ").toLowerCase().includes(needle)
  ) : [];
  const matches = needle ? molecules.filter(m => m.toLowerCase().includes(needle)) : [];
  const exact = molecules.find(m => m.toLowerCase() === needle);
  const quoteFor = (name: string) => waHref(phone1, `Please send me a quote for ${name}`);
  const quote = quoteFor(q);
  const showProducts = type !== "molecules", showMolecules = type !== "products";
  const total = (showProducts ? products.length : 0) + (showMolecules ? matches.length : 0);

  return (
    <>
      <section className="bg-linear-to-br from-wine to-brand px-4 py-12 text-center text-white sm:py-16">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
          {q ? <>Search Results for <span className="break-all text-[#ffc9cf]">“{q}”</span></> : "Search"}
        </h1>
        <p role="status" className="mt-4 text-white/80">
          {q ? `Found ${total} ${total === 1 ? "result" : "results"} matching your search` : "Type a medicine or molecule name."}
        </p>
        <form key={q + type} action="/search" role="search" className="mx-auto mt-7 flex max-w-2xl flex-col gap-3 sm:flex-row">
          <input type="search" name="q" defaultValue={q} placeholder="Medicine or molecule name" aria-label="Medicine or molecule name"
            className="min-w-0 flex-1 rounded-xl bg-white px-5 py-3 text-wine outline-none focus:ring-4 focus:ring-white/30" />
          <select name="type" defaultValue={type} aria-label="Show" className="rounded-xl bg-white px-4 py-3 text-wine outline-none focus:ring-4 focus:ring-white/30">
            <option value="all">All Results</option>
            <option value="products">Products</option>
            <option value="molecules">Molecules</option>
          </select>
          <button className="cursor-pointer rounded-xl border border-white/50 bg-brand px-8 py-3 font-semibold hover:bg-wine">Search</button>
        </form>
      </section>

      <div className="mx-auto w-full max-w-[var(--page-width)] px-4">
        {!q && <p className="mt-10 text-center text-muted">You can also browse the <Link href="/molecules" className="font-semibold underline">Molecules Directory</Link>.</p>}

        {showProducts && products.length > 0 && (
          <section className="mt-10">
            <h2 className="flex items-center gap-3 text-2xl font-semibold">Products <span className="rounded-full bg-[#f7e7e9] px-3 py-1 text-sm text-brand">{products.length} found</span></h2>
            <ul className="mt-6 grid justify-items-center gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {products.map(p => <ProductTile key={p.category + p.slug} product={p} category={p.category} eyebrow={labels.get(p.category)} />)}
            </ul>
          </section>
        )}

        {q && showProducts && !products.length && (
          <div className="mt-10 rounded-2xl border border-line bg-white p-8">
            <h2 className="text-xl font-semibold">No product listed for “{q}” yet</h2>
            <p className="mt-2 text-muted">Our team can check availability and pricing for you.</p>
          </div>
        )}

        {showMolecules && matches.length > 0 && (
          <section className="mt-10">
            <h2 className="flex items-center gap-3 text-2xl font-semibold">Molecules <span className="rounded-full bg-[#f7e7e9] px-3 py-1 text-sm text-brand">{matches.length} found</span></h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {matches.map(m => (
                <li key={m}><Link prefetch={false} href={"/molecule/" + slugify(m)} className="block rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold hover:border-brand">{m}</Link></li>
              ))}
            </ul>
          </section>
        )}

        {q && (
          <aside aria-labelledby="help-title" className="mt-12 flex flex-col gap-6 rounded-3xl bg-linear-to-br from-wine to-brand p-6 text-white shadow-[0_18px_40px_#35080b26] sm:p-9 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <h2 id="help-title" className="text-2xl font-semibold tracking-tight">Need price or availability?</h2>
              <p className="mt-2 text-white/80">Ask our team about <span className="break-all font-semibold text-white">{q}</span>.</p>
              {exact && <a href={"https://pubchem.ncbi.nlm.nih.gov/#query=" + encodeURIComponent(exact)} target="_blank" rel="noopener noreferrer"
                className="mt-4 inline-block text-sm text-white/80 underline underline-offset-4 hover:text-white">About this molecule on PubChem ↗</a>}
            </div>
            <div className="flex shrink-0 flex-col gap-3 text-sm font-semibold sm:flex-row">
              <a href={quote} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-wine transition hover:-translate-y-0.5 hover:shadow-lg">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.2-.4.700-1.300.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.200c0 1.300.9 2.500 1.100 2.700s1.900 2.900 4.500 4c1.700.7 2.300.8 3.100.6.5-.1 1.500-.6 1.700-1.200s.2-1.100.2-1.200-.3-.2-.5-.3Z"/></svg>
                Request quote on WhatsApp
              </a>
              <Link href="/contact" className="flex items-center justify-center rounded-full border border-white/50 px-6 py-3.5 transition hover:-translate-y-0.5 hover:bg-white/10">Send an enquiry →</Link>
            </div>
          </aside>
        )}
      </div>
    </>
  );
}
