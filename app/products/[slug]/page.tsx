import Link from "next/link";
import ProductTile from "../ProductTile";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Suspense } from "react";
import Navbar from "../../components/Navbar";
import { categories } from "../data";
import { getBanners, getCategory, getGroups, getPage, getProducts } from "@/lib/data";
import { fill } from "@/lib/pageContent";
import styles from "../page.module.css";

type Props = { params: Promise<{ slug: string }> };

const paras = (t?: string) => String(t ?? "").split(/\n\s*\n/).map(x => x.trim()).filter(Boolean);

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
    const [products, b, text] = await Promise.all([getProducts(category.slug), getBanners(), getPage("productList")]);
  const banner = category.image || b.productsImage;

  return (
    <>
        <section className={styles.hero} aria-labelledby="cat-title"
          style={banner ? { background: `linear-gradient(115deg, #2a0609cc, #5c122099), url(${banner}) center / cover` } : undefined}>
          <div className={`${styles.heroInner} ${styles.heroSolo}`}>
            <div>
              <h1 id="cat-title">{category.label}</h1>
            </div>
          </div>
        </section>
        {paras(category.intro).length > 0 && (
          <section className="mx-auto max-w-4xl space-y-4 px-6 pt-10 text-center text-lg leading-relaxed text-muted">
            {paras(category.intro).map((p, i) => <p key={i}>{p}</p>)}
          </section>
        )}
        <section aria-labelledby="products-heading" className="bg-linear-to-b from-white via-[#fbf4f3] to-white px-4 pt-12 pb-20 text-wine sm:px-8 lg:pt-16">
          <h2 id="products-heading" className="mb-10 flex items-center justify-center gap-5 font-serif text-4xl font-semibold sm:text-5xl">
            <span aria-hidden="true" className="h-px w-16 bg-linear-to-r from-transparent to-berry/60 sm:w-24" />
            <span>{text.categoryTitle} <em className="font-normal text-brand">{text.categoryAccent}</em></span>
            <span aria-hidden="true" className="h-px w-16 bg-linear-to-l from-transparent to-berry/60 sm:w-24" />
          </h2>
          {products.length > 0 ? (
            <ul className="mx-auto flex max-w-[var(--page-width)] flex-wrap justify-center gap-6 xl:*:w-[calc(25%-1.125rem)]">
              {products.map(p => <ProductTile key={p.slug} product={p} category={category.slug} />)}
            </ul>
          ) : <p className="text-center text-muted">{text.categoryEmpty}</p>}
        </section>
        {paras(category.more).length > 0 && (
          <section className="mx-auto max-w-4xl space-y-4 px-6 pb-14 pt-4 text-lg leading-relaxed text-muted">
            {paras(category.more).map((p, i) => <p key={i}>{p}</p>)}
          </section>
        )}
    </>
  );
}

// a product group (e.g. Oncology) shows the products of all its categories on one page
async function GroupContent({ slug }: { slug: string }) {
  const [groups, b, text, divisions] = await Promise.all([getGroups(), getBanners(), getPage("productList"), getPage("divisions")]);
  const group = groups.find(g => g.slug === slug);
  if (!group) notFound();
  const lists = await Promise.all(group.items.map(async c =>
    (await getProducts(c.slug)).map(product => ({ product, category: c.slug }))));
  // the same product listed in two categories is shown once
  const products = [...new Map(lists.flat().map(x => [x.product.name.trim().toLowerCase(), x])).values()];
  const banner = divisions["banner_" + slug] || b.productsImage;
  const intro = paras(divisions["intro_" + slug]);
  return (
    <>
      <section className={styles.hero} aria-labelledby="group-title"
        style={banner ? { background: `linear-gradient(115deg, #2a0609cc, #5c122099), url(${banner}) center / cover` } : undefined}>
        <div className={`${styles.heroInner} ${styles.heroSolo}`}>
          <div><h1 id="group-title">{group.label}</h1></div>
        </div>
      </section>
      <section aria-labelledby="group-products" className="bg-linear-to-b from-white via-[#fbf4f3] to-white px-4 pt-12 pb-16 text-wine sm:px-8 lg:pt-16">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 id="group-products" className="text-3xl font-bold tracking-tight sm:text-4xl">{fill(text.groupTitle, { division: group.label })}</h2>
          <span aria-hidden="true" className="mx-auto mt-3 block h-1 w-24 rounded-full bg-linear-to-r from-brand to-berry" />
          <p className="mt-5 text-lg leading-relaxed text-muted">{text.groupText}</p>
          {intro.map((p, i) => <p key={i} className="mt-4 leading-relaxed whitespace-pre-line text-muted">{p}</p>)}
          <dl className="mt-7 flex justify-center gap-6 sm:gap-12">
            {text.stats.map(s => [fill(s.value, { count: products.length }), s.label])
              .filter(([value]) => value !== "0").map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="text-xs text-muted sm:text-sm">{label}</dt>
                <dd className="text-2xl font-bold text-brand">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        {products.length > 0 ? (
          <ul className="mx-auto flex max-w-[var(--page-width)] flex-wrap justify-center gap-6 xl:*:w-[calc(25%-1.125rem)]">
            {products.map(({ product, category }) => <ProductTile key={`${category}/${product.slug}`} product={product} category={category} />)}
          </ul>
        ) : (
          <p className="text-center text-muted">{text.groupEmpty} <Link href="/contact" className="text-brand underline">{text.groupEmptyLink}</Link>.</p>
        )}
      </section>
    </>
  );
}
