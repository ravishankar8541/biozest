import Image from "next/image";
import Link from "next/link";
import NavSearch from "../components/NavSearch";
import Navbar from "../components/Navbar";
import ContactFormSection from "../components/ContactFormSection";
import { categoryHref, mainDivision } from "./data";
import { getBanners, getGroups, getSection } from "@/lib/data";
import { divisionImage, externalImage } from "@/lib/media";
import styles from "./catalogue.module.css";

export const metadata = {
  title: "Products | BioZest Healthcare",
  description: "Explore BioZest medicines, vaccines and medical devices by division or search for a medicine or molecule.",
};

export default async function ProductsPage() {
  const [groups, b, range] = await Promise.all([getGroups(), getBanners(), getSection("range")]);
  return (
    <>
      <Navbar />
      <main className="pt-[var(--nav-height)]">
        <section className={styles.banner}>
          <Image src={b.productsImage || "/catalogue-hero.webp"} unoptimized={externalImage(b.productsImage || "/")} alt="" fill priority sizes="100vw" />
          <div>
            <p className={styles.kicker}>BioZest Healthcare</p>
            <h1>{b.productsTitle === "Products" ? "Our Products" : b.productsTitle}</h1>
            <p>Explore medicines, vaccines and medical devices across {groups.length} divisions. Contact our team for pricing and availability.</p>
            <Link href="/contact">Request a Quote &nbsp; &rarr;</Link>
          </div>
        </section>
        <NavSearch catalogueClass={styles.search} />
        <section className={styles.catalogue}>
          <h2>Browse by <em>Division</em></h2>
          <div className={styles.grid}>
            {groups.map(({ slug, label, items, blurb }) => {
              // products added straight to a division have no sub-category of their own to list
              const subs = items.filter(item => !mainDivision(item.slug));
              return (
                <article key={slug} id={slug}>
                  <Link href={items.length ? categoryHref(slug) : "/contact"} className={styles.card}>
                    <Image src={divisionImage(range, slug)} unoptimized={externalImage(divisionImage(range, slug))} alt="" width={356} height={356} sizes="160px" className="aspect-square object-cover" />
                    <div>
                      <h3>{label}</h3>
                      <p>{blurb}</p>
                      <strong>{items.length ? "View products" : "Send enquiry"} &rarr;</strong>
                    </div>
                  </Link>
                  {subs.length > 0 && (
                    <details>
                      <summary>{subs.length} {subs.length === 1 ? "category" : "categories"}</summary>
                      {subs.map(item => <Link key={item.slug} href={categoryHref(item.slug)}>{item.label}</Link>)}
                    </details>
                  )}
                </article>
              );
            })}
          </div>
        </section>
        <ContactFormSection />
      </main>
    </>
  );
}
