import Link from "next/link";
import Navbar from "../components/Navbar";
import Appointment from "../components/Appointment";
import { categoryHref, groups } from "./data";
import styles from "./page.module.css";

export const metadata = {
  title: "Products | BioZest Healthcare",
  description: "Browse BioZest Healthcare pharmaceutical products by category: oncology, anti-infectives, antifungal, women's health, critical care, injectables and tablets.",
};

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-[var(--nav-height)]">
        <section className={styles.hero} aria-labelledby="products-title">
          <div className={`${styles.heroInner} ${styles.heroSolo}`}>
            <div>
              <h1 id="products-title">Products</h1>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          {groups.map(g => (
            <div key={g.slug}>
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
