import Image from "next/image";
import Link from "next/link";
import NavSearch from "../components/NavSearch";
import Navbar from "../components/Navbar";
import ContactFormSection from "../components/ContactFormSection";
import { categoryHref, mainDivision } from "./data";
import { getBanners, getGroups, getPage, getSection } from "@/lib/data";
import { fill } from "@/lib/pageContent";
import { divisionImage, externalImage } from "@/lib/media";
import styles from "./catalogue.module.css";

export const metadata = {
  title: "Products | BioZest Healthcare",
  description: "Explore BioZest medicines, vaccines and medical devices by division or search for a medicine or molecule.",
};

export default async function ProductsPage() {
  const [groups, b, range, text] = await Promise.all([getGroups(), getBanners(), getSection("range"), getPage("productList")]);
  return (
    <>
      <Navbar />
      <main className="pt-[var(--nav-height)]">
        <section className={styles.banner}>
          <Image src={b.productsImage || "/catalogue-hero.webp"} unoptimized={externalImage(b.productsImage || "/")} alt="" fill priority sizes="100vw" />
          <div>
            <p className={styles.kicker}>{text.kicker}</p>
            <h1>{b.productsTitle === "Products" ? "Our Products" : b.productsTitle}</h1>
            <p>{fill(text.listText, { count: groups.length })}</p>
            <Link href="/contact">{text.listButton} &nbsp; &rarr;</Link>
          </div>
        </section>
        <NavSearch catalogueClass={styles.search} />
        <section className={styles.catalogue}>
          <h2>{text.browseTitle} <em>{text.browseAccent}</em></h2>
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
                      <strong>{items.length ? text.viewLabel : text.enquiryLabel} &rarr;</strong>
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
