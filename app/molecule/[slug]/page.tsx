import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import ProductTile from "../../products/ProductTile";
import { getMolecule, getSettings } from "@/lib/data";
import { waHref } from "@/lib/contact";

type Params = Promise<{ slug: string }>;

const sections = [
  ["overview", "Overview"],
  ["background", "Background and Date of Approval"],
  ["uses", "Uses"],
  ["administration", "Administration"],
  ["sideEffects", "Side Effects"],
  ["warnings", "Warnings"],
  ["precautions", "Precautions"],
  ["tips", "Expert Tips"],
] as const;

export async function generateMetadata({ params }: { params: Params }) {
  const data = await getMolecule((await params).slug);
  return { title: data ? `${data.info.name} - Uses, Side Effects, Warnings & FAQs | BioZest Healthcare` : "Molecule not found" };
}

export default function MoleculePage({ params }: { params: Params }) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#fffbfb] px-4 pb-20 pt-[calc(var(--nav-height)+2.5rem)] text-wine">
        <div className="mx-auto w-full max-w-[var(--page-width)]">
          <Suspense fallback={<p role="status">Loading…</p>}>
            <Details params={params} />
          </Suspense>
        </div>
      </main>
    </>
  );
}

async function Details({ params }: { params: Params }) {
  const data = await getMolecule((await params).slug);
  if (!data) notFound();
  const { info, products } = data;
  const faqs = (info.faqs ?? []).filter(f => f.question && f.answer);
  const references = (info.references ?? []).filter(([, link]) => /^https?:\/\//i.test(link ?? ""));
  const hasText = sections.some(([key]) => info[key]?.trim()) || faqs.length > 0;
  const { phone1 } = await getSettings();
  const quote = waHref(phone1, `Please send me a quote for ${info.name}`);

  return (
    <>
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/" className="hover:underline">Home</Link> / <Link href="/molecules" className="hover:underline">Molecules</Link> / <span className="text-wine">{info.name}</span>
      </nav>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">{info.name}</h1>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {info.image && <img src={info.image} alt={info.name} className="mt-6 max-h-80 w-full rounded-2xl border border-line bg-white object-contain p-4" />}

      {sections.map(([key, title]) => info[key]?.trim() && (
        <section key={key} className="mt-8">
          <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
          {info[key]!.split(/\n\s*\n/).map((text, i) => <p key={i} className="mt-3 whitespace-pre-line leading-7 text-muted">{text}</p>)}
        </section>
      ))}

      {!hasText && <p className="mt-6 rounded-2xl border border-line bg-white p-6 text-muted">
        Detailed information about {info.name} will be added soon. Contact our team for product information.
      </p>}

      {faqs.length > 0 && (
        <section className="mt-10">
          <h2 className="text-2xl font-semibold tracking-tight">FAQs</h2>
          {faqs.map((f, i) => (
            <details key={i} className="mt-3 rounded-2xl border border-line bg-white p-5">
              <summary className="cursor-pointer font-semibold">{f.question}</summary>
              <p className="mt-3 whitespace-pre-line leading-7 text-muted">{f.answer}</p>
            </details>
          ))}
        </section>
      )}

      {references.length > 0 && (
        <section className="mt-10">
          <h2 className="text-2xl font-semibold tracking-tight">References</h2>
          <ul className="mt-3 list-disc pl-5">
            {references.map(([label, link]) => <li key={link}><a href={link} target="_blank" rel="noopener noreferrer" className="break-all underline">{label || link}</a></li>)}
          </ul>
        </section>
      )}

      {hasText && <p className="mt-6 text-sm text-muted">This information is for general awareness only. Please consult a qualified doctor before using any medicine.</p>}

      <section className="mt-10">
        <h2 className="text-2xl font-semibold tracking-tight">Related Products</h2>
        {products.length > 0 ? (
          <ul className="mt-5 grid justify-items-center gap-8 sm:grid-cols-2 sm:justify-items-start">
            {products.map(p => <ProductTile key={p.category + p.slug} product={p} category={p.category} />)}
          </ul>
        ) : <p className="mt-3 text-muted">No product listed for {info.name} yet. Ask us about availability.</p>}
        <Link prefetch={false} href={"/search/" + (await params).slug} className="mt-4 inline-block text-sm font-semibold underline underline-offset-4">Search products</Link>
      </section>

      <aside className="mt-10 rounded-3xl bg-brand p-6 text-white sm:p-8">
        <h2 className="text-xl font-semibold">Need help?</h2>
        <p className="mt-1 text-sm text-white/85">Ask our team about availability and pricing of {info.name}.</p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
          <a href={quote} target="_blank" rel="noopener noreferrer" className="rounded-full bg-white px-6 py-3 text-wine">Get a quote ↗</a>
          <Link href="/contact" className="rounded-full border border-white/50 px-6 py-3">Contact us</Link>
        </div>
      </aside>
    </>
  );
}
