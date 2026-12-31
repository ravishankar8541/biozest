import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import type { Metadata } from "next";
import Navbar from "../../components/Navbar";
import { getBlog, getBlogs, getPage, getSettings } from "@/lib/data";
import { slugify } from "@/lib/schema";
import { Cover, MedicineCta, readTime } from "../shared";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const blogs = await getBlogs();
  return blogs.length ? blogs.map(b => ({ slug: String(b.slug) })) : [{ slug: "_" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const b = await getBlog((await params).slug);
  return b ? { title: `${b.title} | BioZest Healthcare`, description: String(b.excerpt ?? "") } : {};
}

export default function BlogPage({ params }: Props) {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-[var(--page-width)] px-[clamp(16px,2vw,36px)] pb-20 pt-[calc(var(--nav-height)+3rem)] text-wine">
        <Suspense fallback={<div className="min-h-[60dvh]" aria-busy="true" />}>
          <Article params={params} />
        </Suspense>
      </main>
    </>
  );
}

// "## " is a heading, lines starting "- " are bullets, anything else is a paragraph
function Body({ text }: { text: string }) {
  return text.split(/\n\s*\n/).filter(t => t.trim()).map((block, i) => {
    const t = block.trim();
    if (t.startsWith("## ")) {
      const [head, ...more] = t.slice(3).split("\n");
      return (
        <div key={i}>
          <h2 id={slugify(head)} className="scroll-mt-32 pt-4 text-2xl font-semibold">{head}</h2>
          {more.length > 0 && <Body text={more.join("\n")} />}
        </div>
      );
    }
    if (t.startsWith("### ")) {
      const [head, ...more] = t.slice(4).split("\n");
      return (
        <div key={i}>
          <h3 className="pt-5 text-xl font-semibold">{head}</h3>
          {more.length > 0 && <Body text={more.join("\n")} />}
        </div>
      );
    }
    const lines = t.split("\n");
    return lines.every(l => l.startsWith("- "))
      ? <ul key={i} className="mt-4 list-disc space-y-2 pl-6">{lines.map((l, j) => <li key={j}>{l.slice(2)}</li>)}</ul>
      : lines.every(l => /^\d+\. /.test(l))
      ? <ol key={i} className="mt-4 list-decimal space-y-2 pl-6">{lines.map((l, j) => <li key={j}>{l.replace(/^\d+\. /, "")}</li>)}</ol>
      : <p key={i} className="mt-4 whitespace-pre-line">{t}</p>;
  });
}

async function Article({ params }: Props) {
  const slug = (await params).slug;
  const [blogs, { phone1 }, cta] = await Promise.all([getBlogs(), getSettings(), getPage("otherPages")]);
  const i = blogs.findIndex(x => x.slug === slug);
  const b = blogs[i];
  if (!b) notFound();
  const body = String(b.body ?? "");
  const headings = [...body.matchAll(/^## (.+)$/gm)].map(m => m[1].trim());
  const latest = blogs.filter(x => x.slug !== slug).slice(0, 3);
  const share = encodeURIComponent(`${b.title} - BioZest Healthcare`);
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
      <article className="min-w-0">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <Link href="/" className="hover:text-brand">Home</Link> / <Link href="/blogs" className="hover:text-brand">Blogs</Link> / <span>{String(b.title)}</span>
        </nav>
        <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">{String(b.title)}</h1>
        <p className="mt-4 text-muted">{[b.category, b.date, readTime(b)].filter(Boolean).join(" · ")}</p>
        <Cover blog={b} className="mt-8 rounded-3xl object-top lg:max-h-[620px]" sizes="(min-width: 1024px) 70vw, 100vw" />
        {b.excerpt ? <p className="mt-8 border-l-4 border-brand pl-5 text-xl leading-relaxed">{String(b.excerpt)}</p> : null}
        {headings.length > 1 && (
          <nav aria-label="In this article" className="mt-8 rounded-2xl border border-line bg-white p-6">
            <p className="font-semibold">In this article</p>
            <ol className="mt-3 list-decimal space-y-1 pl-5 text-brand">
              {headings.map(h => <li key={h}><a href={"#" + slugify(h)} className="hover:underline">{h}</a></li>)}
            </ol>
          </nav>
        )}
        <div className="mt-6 text-lg leading-relaxed"><Body text={body} /></div>
        <p className="mt-10 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-950">
          This article is for general information only and is not medical advice. Please talk to a registered medical practitioner before starting, stopping or changing any medicine.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3 text-sm font-semibold">
          <span>Share:</span>
          <a className="rounded-full border border-line px-4 py-2 hover:border-brand" target="_blank" rel="noopener noreferrer" href={"https://wa.me/?text=" + share}>WhatsApp</a>
          <a className="rounded-full border border-line px-4 py-2 hover:border-brand" href={`mailto:?subject=${share}`}>Email</a>
        </div>
        <nav aria-label="More articles" className="mt-8 grid gap-4 sm:grid-cols-2">
          {([["← Previous article", blogs[i + 1]], ["Next article →", blogs[i - 1]]] as const).map(([label, x]) => x && (
            <Link key={label} href={`/blogs/${x.slug}`} className="rounded-2xl border border-line bg-white p-5 hover:border-brand">
              <span className="text-sm text-muted">{label}</span>
              <span className="mt-1 block font-semibold">{String(x.title)}</span>
            </Link>
          ))}
        </nav>
      </article>

      <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
        {latest.length > 0 && (
          <section className="rounded-3xl border border-line bg-white p-6">
            <h2 className="text-xl font-semibold">Latest articles</h2>
            <ul className="mt-4 space-y-4">
              {latest.map(x => (
                <li key={x.id}>
                  <Link href={`/blogs/${x.slug}`} className="grid grid-cols-[110px_1fr] items-center gap-4 hover:text-brand">
                    <Cover blog={x} className="rounded-xl" sizes="110px" />
                    <span className="text-sm font-semibold leading-snug">{String(x.title)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        <MedicineCta phone={phone1} title={cta.blogCtaTitle} text={cta.blogCtaText} />
      </aside>
    </div>
  );
}
