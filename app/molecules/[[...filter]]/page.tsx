import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import BannerShade from "../../components/BannerShade";
import SearchForm from "../SearchForm";
import ProductTile from "../../products/ProductTile";
import { compositionsOf } from "@/lib/molecule";
import { getAllProducts, getBanners, getMolecules, getSettings } from "@/lib/data";
import { waHref } from "@/lib/contact";
import { moleculesPath, unsegment } from "@/lib/urls";
import { slugify } from "@/lib/schema";
import styles from "../directory.module.css";

export const metadata = { title: "Molecules Directory | BioZest Healthcare" };

const size = 12;
type Params = Promise<{ filter?: string[] }>;

// /molecules/<letter>/search/<text>/page/<number>, every part optional
function parse(parts: string[]) {
  const rest = [...parts];
  const alpha = /^[a-z]$/i.test(rest[0] ?? "") ? rest.shift()!.toUpperCase() : "";
  let q = "", page = 1;
  if (rest[0] === "search" && rest[1]) q = unsegment(rest.splice(0, 2)[1]).trim();
  if (rest[0] === "page" && /^\d+$/.test(rest[1] ?? "")) page = Number(rest.splice(0, 2)[1]);
  if (rest.length) notFound();
  return { alpha, q, page };
}

export default function Molecules({ params }: { params: Params }) {
  return (
    <>
      <Navbar />
      <Suspense fallback={<main className="min-h-screen bg-[#fffbfb] pt-[var(--nav-height)]" />}>
        <MoleculesContent params={params} />
      </Suspense>
    </>
  );
}

async function MoleculesContent({ params }: { params: Params }) {
  const [b, molecules, { phone1 }, products] = await Promise.all([getBanners(), getMolecules(), getSettings(), getAllProducts()]);
  const { alpha, q, page: asked } = parse((await params).filter ?? []);
  const normalize = (value: string) => value.toLowerCase().replace(/[^\p{L}\p{N}.]+/gu, "");
  const terms = q.split(/\s+/).map(normalize).filter(Boolean);
  const matches = (text: string) => {
    const key = normalize(text);
    return terms.length > 0 && terms.every(term => {
      if (!/^\d/.test(term)) return key.includes(term);
      const pattern = term.replaceAll(".", "\\.");
      return new RegExp("(^|[^0-9.])" + pattern + "(?![0-9.])").test(key);
    });
  };
  const ranked = products.flatMap(product => {
    if (!terms.length) return [];
    const ingredients = compositionsOf(product.specs);
    const strength = product.specs.find(([label]) => /^strength$/i.test(label))?.[1] ?? "";
    const fields = [product.name, ...ingredients];
    if (!fields.some(field => field.toUpperCase().startsWith(alpha)) ||
        !matches([...fields, strength].join(" "))) return [];
    const score = normalize(product.name).startsWith(normalize(q)) ? 0 : matches(product.name) ? 1 : 2;
    return [{ product, score }];
  }).sort((a,b) => a.score - b.score || a.product.name.localeCompare(b.product.name));
  const results = molecules.filter(name =>
    name.toUpperCase().startsWith(alpha) && (!q || matches(name))
  );
  const pages = Math.ceil(results.length / size);
  const page = Math.max(1, Math.min(pages, asked));
  const start = (page - 1) * size;
  const visible = results.slice(start, start + size);

  const groups = new Map<string, string[]>();
  for (const name of visible) {
    const letter = name[0].toUpperCase();
    groups.set(letter, [...(groups.get(letter) ?? []), name]);
  }
  // first, last and the pages around the current one; 0 marks a gap
  const numbers = Array.from({ length: pages }, (_, i) => i + 1)
    .filter(n => n === 1 || n === pages || Math.abs(n - page) <= 1)
    .flatMap((n, i, list) => (i && n - list[i - 1] > 1 ? [0, n] : [n]));

  const url = (letter = "", number = 1) => moleculesPath(letter, q, number);

  return (
    <>
      <main className="bg-[#fffbfb] pb-20 text-wine">
        <section className="relative isolate flex min-h-[calc(260px+var(--nav-height))] pt-[var(--nav-height)] items-center bg-cover bg-center sm:min-h-[calc(340px+var(--nav-height))] lg:min-h-[calc(420px+var(--nav-height))]"
          style={{ backgroundImage: `url(${b.moleculesImage})` }}>
          <BannerShade />
          <div className="mx-auto w-full max-w-[var(--page-width)] px-6">
            <h1 className="text-4xl font-semibold tracking-tight text-[#ffdadc] sm:text-5xl lg:text-6xl">
              {b.moleculesTitle} <span className="text-[#ffb6bf]">{b.moleculesAccent}</span>
            </h1>
            <p className="mt-3 max-w-md text-base text-white/85 sm:text-lg">{b.moleculesText}</p>
          </div>
        </section>
        <section id="directory" aria-label="Molecule directory" className={styles.directory}>
          <div className={styles.panel}>
            <SearchForm key={alpha + ":" + q + ":" + page} query={q} className={styles.search}>
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>
              </svg>

            </SearchForm>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xs font-bold tracking-[.16em] uppercase">Browse by letter</h2>
              <Link className="text-sm font-semibold hover:underline" href="/molecules" scroll={false}>↺ Reset</Link>
            </div>
            <nav aria-label="Filter by first letter" className={styles.letters}>
              {["", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map(letter =>
                <Link key={letter} prefetch={false} scroll={false} href={moleculesPath(letter)} aria-current={alpha === letter ? "true" : undefined}>
                  {letter || "All"}
                </Link>
              )}
            </nav>
          </div>
          {q && <section aria-label="Matching products" className="mt-8">
            <h2 role="status" className="mb-4 text-2xl font-semibold tracking-tight">
              {ranked.length} {ranked.length === 1 ? "product" : "products"} for <span className="break-all text-brand">&ldquo;{q}&rdquo;</span>
            </h2>
            {!ranked.length && results.length > 0 && <p className="text-muted">No products listed for this ingredient. See the molecule details below.</p>}
            {ranked.length > 0 && <ul className="grid justify-items-center gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {ranked.slice(0, 8).map(({ product }) => <ProductTile key={product.category + "/" + product.slug} product={product} category={product.category} />)}
            </ul>}
            {ranked.length > 8 && <details className="mt-5">
              <summary className="cursor-pointer font-semibold text-brand">More products ({ranked.length - 8})</summary>
              <ul className="mt-4 grid justify-items-center gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {ranked.slice(8).map(({ product }) => <ProductTile key={product.category + "/" + product.slug} product={product} category={product.category} />)}
              </ul>
            </details>}
          </section>}
          {results.length > 0 && <div className="mt-9 mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-semibold tracking-tight">
              {alpha ? "Starting with " + alpha : "All molecules"}
              {q && <span className="break-all text-brand"> matching “{q}”</span>}
            </h2>
            <span role="status" className="rounded-full bg-[#f7e7e9] px-4 py-2 text-sm font-semibold text-brand">
              {results.length} {results.length === 1 ? "molecule" : "molecules"}
            </span>
          </div>}
          <div key={url(alpha,page)}>
            {[...groups].map(([letter, names]) => (
              <section key={letter} aria-label={"Molecules starting with " + letter} className="mt-6 first:mt-0">
                <h3 className="mb-3 border-b border-line pb-2 text-lg font-semibold text-brand">{letter}</h3>
                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {names.map((name, i) => (
                    <li key={name} className={styles.item} style={{ animationDelay: i * 32 + "ms" }}>
                      <Link prefetch={false} href={"/molecule/" + slugify(name)}>
                        <span aria-hidden="true">{letter}</span>{name}<b aria-hidden="true">→</b>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          {results.length > 0 && <p className="mt-6 text-center text-sm text-muted">
            Showing {start + 1} to {start + visible.length} of {results.length} results
          </p>}
          {!results.length && !ranked.length && <div className="rounded-2xl border border-line bg-white p-8 text-center">
            No matches found. Try a product name, ingredient or strength. <Link href="/molecules" scroll={false} className="font-semibold underline">Show all molecules</Link>
          </div>}
          {pages > 1 && <nav aria-label="Result pages" className={styles.pages}>
            {page > 1 && <Link scroll={false} href={url(alpha,page-1)}>Previous</Link>}
            {numbers.map((n, i) => n
              ? <Link key={n} scroll={false} href={url(alpha,n)} aria-current={page === n ? "page" : undefined}>{n}</Link>
              : <span key={"gap" + i} aria-hidden="true" className="self-center">…</span>)}
            {page < pages && <Link scroll={false} href={url(alpha,page+1)}>Next</Link>}
          </nav>}
          <aside className={styles.contact}>
            <div>
              <h2 className="text-xl font-semibold">Looking for a specific molecule?</h2>
              <p className="mt-1 text-sm text-white/85">Contact our team to confirm availability and pricing.</p>
            </div>
            <Link href="/contact">Contact us</Link>
            <a href={waHref(phone1, "Please send me a quote for ")} target="_blank" rel="noopener noreferrer">Request quote ↗</a>
          </aside>
        </section>
      </main>
    </>
  );
}
