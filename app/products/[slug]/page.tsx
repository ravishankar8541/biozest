import Glutaman from "../Glutaman";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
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

export default async function CategoryPage({ params }: Props) {
  const found = findCategory((await params).slug);
  if (!found) notFound();
  const { category } = found;

  return (
    <>
      <Navbar />
      <main className="pt-[var(--nav-height)]">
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
      </main>
    </>
  );
}
