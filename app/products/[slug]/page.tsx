import catalogue from "../catalogue.json";
import ProductCard from "../ProductCard";
import Glutaman from "../Glutaman";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Suspense } from "react";
import Zesdol from "../Zesdol";
import Coriosurge from "../Coriosurge";
import Eutrig from "../Eutrig";
import Navbar from "../../components/Navbar";
import { categories, findCategory } from "../data";
import styles from "../page.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return categories.map(c => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = findCategory((await params).slug);
  if (!found) return {};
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
  const found = findCategory((await params).slug);
  if (!found) notFound();
  const { category } = found;
  const product = Object.hasOwn(catalogue, category.slug)
    ? catalogue[category.slug as keyof typeof catalogue]
    : undefined;

  return (
    <>
        <section className={styles.hero} aria-labelledby="cat-title">
          <div className={`${styles.heroInner} ${styles.heroSolo}`}>
            <div>
              <h1 id="cat-title">{category.label}</h1>
            </div>
          </div>
        </section>
        {category.slug === "glutathione-skin-whitening-injection" && <Glutaman />}
        {category.slug === "injection" && <Eutrig />}
        {category.slug === "injectables" && <Coriosurge />}
        {category.slug === "diclofenac-diethylamine-and-menthol-gel" && <Zesdol />}
        {product && (
          <ProductCard id={category.slug + "-product"} name={product.name}
            views={[{ src: product.src, label: product.name + " packaging" }]}
            specs={product.specs} description={product.description} />
        )}
    </>
  );
}
