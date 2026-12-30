import Link from "next/link";
import ProductTile from "../ProductTile";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Suspense } from "react";
import Navbar from "../../components/Navbar";
import { categories, categoryHref } from "../data";
import { getBanners, getCategory, getGroups, getProducts } from "@/lib/data";
import styles from "../page.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return categories.map(c => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const found = await getCategory(slug);
  if (!found) {
    const group = (await getGroups()).find(g => g.slug === slug);
    return group ? { title: `${group.label} | BioZest Healthcare`, description: group.blurb } : {};
  }
  if (found.category.slug === "diclofenac-diethylamine-and-menthol-gel") return {
    title: "Zesdol Gel 30 g | BioZest Healthcare",
    description: "View Zesdol Gel composition and pack size. Contact BioZest for current pricing and availability.",
  };
  return {
    title: `${found.category.label} | BioZest Healthcare`,
    description: `${found.category.label} supply and export from New Delhi, India. Ask BioZest Healthcare about availability, pack sizes and pricing.`,
  };
}

export default function CategoryPage({ params }: Props) {
  return (
    <>
      <Navbar />
      <main className="pt-[var(--nav-height)]">
        <Suspense fallback={<div className="min-h-[60dvh]" aria-busy="true" />}>
          <CategoryContent params={params} />
        </Suspense>
      </main>
    </>
  );
}

async function CategoryContent({ params }: Props) {
  const { slug } = await params;
  const found = await getCategory(slug);
  if (!found) return <GroupContent slug={slug} />;
  const { category } = found;
  const extra = category as typeof category & { intro?: string; more?: string };
  const paras = (t?: string) => String(t ?? "").split(/\n\s*\n/).map(x => x.trim()).filter(Boolean);
  const [products, b] = await Promise.all([getProducts(category.slug), getBanners()]);

  return (
    <>
        <section className={styles.hero} aria-labelledby="cat-title"
          style={b.productsImage ? { background: `linear-gradient(115deg, #2a0609cc, #5c122099), url(${b.productsImage}) center / cover` } : undefined}>
          <div className={`${styles.heroInner} ${styles.heroSolo}`}>
            <div>
              <h1 id="cat-title">{category.label}</h1>
            </div>
          </div>
        </section>
        {paras(extra.intro).length > 0 && (
          <section className="mx-auto max-w-4xl space-y-4 px-6 pt-10 text-center text-lg leading-relaxed text-muted">
            {paras(extra.intro).map((p, i) => <p key={i}>{p}</p>)}
          </section>
        )}
        <section aria-labelledby="products-heading" className="bg-linear-to-b from-white via-[#fbf4f3] to-white px-4 pt-12 pb-20 text-wine sm:px-8 lg:pt-16">
          <h2 id="products-heading" className="mb-10 flex items-center justify-center gap-5 font-serif text-4xl font-semibold sm:text-5xl">
            <span aria-hidden="true" className="h-px w-16 bg-linear-to-r from-transparent to-berry/60 sm:w-24" />
            <span>Our <em className="font-normal text-brand">Products</em></span>
            <span aria-hidden="true" className="h-px w-16 bg-linear-to-l from-transparent to-berry/60 sm:w-24" />
          </h2>
          {products.length > 0 ? (
            <ul className="mx-auto flex max-w-[1240px] flex-wrap justify-center gap-8">
              {products.map(p => <ProductTile key={p.slug} product={p} category={category.slug} />)}
            </ul>
          ) : <p className="text-center text-muted">Products in this category are being updated. Contact our team for availability.</p>}
        </section>
        {paras(extra.more).length > 0 && (
          <section className="mx-auto max-w-4xl space-y-4 px-6 pb-14 pt-4 text-lg leading-relaxed text-muted">
            {paras(extra.more).map((p, i) => <p key={i}>{p}</p>)}
          </section>
        )}
    </>
  );
}

// a product group (e.g. Oncology) lists the categories inside it
async function GroupContent({ slug }: { slug: string }) {
  const [groups, b] = await Promise.all([getGroups(), getBanners()]);
  const group = groups.find(g => g.slug === slug);
  if (!group) notFound();
  return (
    <>
      <section className={styles.hero} aria-labelledby="group-title"
        style={b.productsImage ? { background: `linear-gradient(115deg, #2a0609cc, #5c122099), url(${b.productsImage}) center / cover` } : undefined}>
        <div className={`${styles.heroInner} ${styles.heroSolo}`}>
          <div><h1 id="group-title">{group.label}</h1></div>
        </div>
      </section>
      <section className={styles.section}>
        <div className={styles.groupHead}>
          <i aria-hidden="true">{group.icon}</i>
          <div><h3>{group.label}</h3><p>{group.blurb}</p></div>
        </div>
        {!group.items.length && (
          <p className="text-center text-muted">Looking for a medicine from this division? <Link href="/contact" className="text-brand underline">Send us an enquiry</Link>.</p>
        )}
        <div className={styles.chips}>
          {group.items.map(c => (
            <Link key={c.slug} href={categoryHref(c.slug)} className={styles.chip}>{c.label}<span aria-hidden="true">→</span></Link>
          ))}
        </div>
      </section>
    </>
  );
}
