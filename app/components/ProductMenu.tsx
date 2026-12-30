"use client";

import Link from "next/link";
import { categoryHref, mainDivision, type ProductGroup } from "../products/data";
import styles from "./ProductMenu.module.css";

export default function ProductMenu({ visible, groups }: { visible: boolean; groups: ProductGroup[] }) {
  return (
    <section id="product-menu" hidden={!visible} aria-label="Product categories" className={styles.panel}>
      <div className={styles.rail}>
        {groups.map(g => {
          // products added straight to the division are not a sub-category of their own
          const subs = g.items.filter(item => !mainDivision(item.slug));
          return (
          <Link
            key={g.label}
            href={categoryHref(g.slug)}
            prefetch={false}
            className={styles.tab}
            // the wide-screen dropdown stays open for as long as it holds focus
            onClick={event => event.currentTarget.blur()}
          >
            <span className={styles.ico} aria-hidden="true">{g.icon}</span>
            <span className={styles.tabText}>
              <b>{g.label}</b>
              <small>{subs.length ? `${subs.length} ${subs.length > 1 ? "categories" : "category"}` : g.items.length ? "View products" : "On enquiry"}</small>
            </span>
            <svg className={styles.chev} viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
          </Link>
          );
        })}
        <Link href="/products" className={styles.tab}>
          <span className={styles.ico} aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
              <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" />
            </svg>
          </span>
          <span className={styles.tabText}><b>All Products</b></span>
          <span className={styles.chev} aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
