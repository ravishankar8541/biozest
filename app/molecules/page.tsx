import { Suspense } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import styles from "./directory.module.css";

export const metadata = { title: "Molecules Directory | BioZest Healthcare" };

// General ingredient index, independent of product availability.
const ingredients = [
  "Abemaciclib", "Abiraterone acetate", "Adalimumab", "Anastrozole",
  "Bevacizumab", "Bortezomib", "Capecitabine", "Carboplatin", "Cisplatin",
  "Darbepoetin alfa", "Denosumab", "Docetaxel", "Doxorubicin",
  "Erlotinib", "Exemestane", "Filgrastim", "Fluorouracil", "Goserelin acetate",
  "Hydroxyurea", "Imatinib", "Irinotecan", "Letrozole", "Methotrexate",
  "Nivolumab", "Olaparib", "Oxaliplatin", "Paclitaxel", "Pembrolizumab",
  "Rituximab", "Sorafenib", "Tamoxifen", "Trastuzumab", "Vincristine", "Zoledronic acid",
];

const size = 12;
const base = "/molecules";
type Params = Record<string, string | string[] | undefined>;

export default function Molecules({ searchParams }: { searchParams: Promise<Params> }) {
  return (
    <>
      <Navbar />
      <Suspense fallback={<main className="min-h-screen bg-[#fffbfb] pt-[var(--nav-height)]" />}>
        <MoleculesContent searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function MoleculesContent({ searchParams }: { searchParams: Promise<Params> }) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q.trim() : "";
  const alpha = typeof params.alpha === "string" && /^[a-z]$/i.test(params.alpha)
    ? params.alpha.toUpperCase() : "";
  const results = ingredients.filter(name =>
    name.startsWith(alpha) && name.toLowerCase().includes(q.toLowerCase())
  );
  const pages = Math.ceil(results.length / size);
  const page = Math.max(1, Math.min(pages, Number.parseInt(String(params.page), 10) || 1));
  const start = (page - 1) * size;
  const visible = results.slice(start, start + size);

  function url(letter = "", number = 1) {
    const query = new URLSearchParams();
    if (letter) query.set("alpha", letter);
    if (q) query.set("q", q);
    if (number > 1) query.set("page", String(number));
    return base + (query.size ? "?" + query : "") + "#directory";
  }

  return (
    <>
      <main className="bg-[#fffbfb] pb-20 text-wine">
        <section className="relative flex min-h-[calc(260px+var(--nav-height))] pt-[var(--nav-height)] items-center bg-cover bg-center sm:min-h-[calc(340px+var(--nav-height))] lg:min-h-[calc(420px+var(--nav-height))]"
          style={{ backgroundImage: "url(/about-banner.webp)" }}>
          <div className="mx-auto w-full max-w-6xl px-6">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Molecules <span className="text-brand">Directory</span>
            </h1>
            <p className="mt-3 max-w-md text-base text-muted sm:text-lg">
              Browse active ingredients by name or first letter.
            </p>
          </div>
        </section>
        <section id="directory" aria-label="Molecule directory" className={styles.directory}>
          <div className={styles.panel}>
            <form key={q} action="/molecules#directory" role="search" className={styles.search}>
              {alpha && <input type="hidden" name="alpha" value={alpha} />}
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>
              </svg>
              <input type="search" name="q" defaultValue={q} placeholder="Search molecules" aria-label="Search molecules" />
              <button>Search</button>
            </form>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xs font-bold tracking-[.16em] uppercase">Browse by letter</h2>
              <Link className="text-sm font-semibold hover:underline" href="/molecules#directory">↺ Reset</Link>
            </div>
            <nav aria-label="Filter by first letter" className={styles.letters}>
              {["", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map(letter =>
                <Link key={letter} prefetch={false} href={url(letter)} aria-current={alpha === letter ? "true" : undefined}>
                  {letter || "All"}
                </Link>
              )}
            </nav>
          </div>
          <div className="mt-9 mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-semibold tracking-tight">
              {alpha ? "Starting with " + alpha : "All molecules"}
              {q && <span className="break-all text-brand"> matching “{q}”</span>}
            </h2>
            <span role="status" className="rounded-full bg-[#f7e7e9] px-4 py-2 text-sm font-semibold text-brand">
              {results.length} {results.length === 1 ? "molecule" : "molecules"}
            </span>
          </div>
          <ul key={url(alpha,page)} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((name, i) => (
              <li key={name} className={styles.item} style={{ animationDelay: i * 32 + "ms" }}>
                <a href={"https://pubchem.ncbi.nlm.nih.gov/#query=" + encodeURIComponent(name)}
                  target="_blank" rel="noopener noreferrer" aria-label={name + " on PubChem (new tab)"}>
                  <span aria-hidden="true">{name[0]}</span>{name}<b aria-hidden="true">↗</b>
                </a>
              </li>
            ))}
          </ul>
          {!results.length && <div className="rounded-2xl border border-line bg-white p-8 text-center">
            No matches found. <Link href="/molecules#directory" className="font-semibold underline">Show all molecules</Link>
          </div>}
          {pages > 1 && <nav aria-label="Result pages" className={styles.pages}>
            {page > 1 && <Link href={url(alpha,page-1)}>Previous</Link>}
            {Array.from({length: pages}, (_, i) =>
              <Link key={i} href={url(alpha,i+1)} aria-current={page === i+1 ? "page" : undefined}>{i+1}</Link>)}
            {page < pages && <Link href={url(alpha,page+1)}>Next</Link>}
          </nav>}
          <aside className={styles.contact}>
            <div>
              <h2 className="text-xl font-semibold">Looking for a specific molecule?</h2>
              <p className="mt-1 text-sm text-white/85">Contact our team to confirm availability and pricing.</p>
            </div>
            <Link href="/contact">Contact us</Link>
            <a href="https://wa.me/919999501258?text=Please%20send%20me%20a%20quote%20for%20" target="_blank" rel="noopener noreferrer">Request quote ↗</a>
          </aside>
        </section>
      </main>
    </>
  );
}
