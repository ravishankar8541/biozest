import Link from "next/link";
import Navbar from "../components/Navbar";
import Appointment from "../components/Appointment";
import { categoryHref } from "./data";
import { getBanners, getGroups } from "@/lib/data";
import styles from "./page.module.css";

export const metadata = {
  title: "Products | BioZest Healthcare",
  description: "Browse BioZest Healthcare pharmaceutical products by category: oncology, rheumatology, nephrology, hematology, antibiotics, cardiology, women's health and general medicines.",
};

export default async function ProductsPage() {
  const [groups, b] = await Promise.all([getGroups(), getBanners()]);
  return (
    <>
      <Navbar />
      <main className="pt-[var(--nav-height)]">
        <section className={styles.hero} aria-labelledby="products-title"
          style={b.productsImage ? { background: `linear-gradient(115deg, #2a0609cc, #5c122099), url(${b.productsImage}) center / cover` } : undefined}>
          <div className={`${styles.heroInner} ${styles.heroSolo}`}>
            <div>
              <h1 id="products-title">{b.productsTitle}</h1>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          {groups.filter(g => g.items.length).map(g => (
            <div key={g.slug} id={g.slug} style={{ scrollMarginTop: "calc(var(--nav-height) + 16px)" }}>
              <div className={styles.groupHead}>
                <i aria-hidden="true">{g.icon}</i>
                <div><h3>{g.label}</h3><p>{g.blurb}</p></div>
              </div>
              <div className={styles.chips}>
                {g.items.map(c => (
                  <Link key={c.slug} href={categoryHref(c.slug)} className={styles.chip}>{c.label}<span aria-hidden="true">→</span></Link>
                ))}
              </div>
            </div>
          ))}
        </section>

        <div className={styles.cta}><Appointment /></div>
      </main>
    </>
  );
}
