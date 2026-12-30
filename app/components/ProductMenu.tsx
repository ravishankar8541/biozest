"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { categoryHref, mainDivision, type ProductGroup } from "../products/data";
import styles from "./ProductMenu.module.css";

export default function ProductMenu({ visible, groups }: { visible: boolean; groups: ProductGroup[] }) {
  // small screens: the divisions are an accordion, all closed to begin with
  const [open, setOpen] = useState<number | null>(null);
  const router = useRouter();

  return (
    <section id="product-menu" hidden={!visible} aria-label="Product categories" className={styles.panel}>
      <div className={styles.rail}>
        {groups.map((g, i) => {
          // products added straight to the division have no sub-category of their own to list
          const subs = g.items.filter(item => !mainDivision(item.slug));
          return (
          <Fragment key={g.label}>
          <button
            type="button"
            className={styles.tab}
            data-open={i === open}
            onClick={(e) => {
              const tab = e.currentTarget;
              // wide screens: a click opens the division's page
              if (window.matchMedia("(min-width: 1360px)").matches) {
                tab.blur();
                router.push(categoryHref(g.slug));
                return;
              }
              setOpen(i === open ? null : i);
              // a list closing above can push the tapped row out of view
              requestAnimationFrame(() => tab.scrollIntoView({ block: "nearest" }));
            }}
          >
            <span className={styles.ico} aria-hidden="true">{g.icon}</span>
            <span className={styles.tabText}>
              <b>{g.label}</b>
              <small>{subs.length ? `${subs.length} ${subs.length > 1 ? "categories" : "category"}` : g.items.length ? "View products" : "On enquiry"}</small>
            </span>
            <svg className={styles.chev} viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
          </button>
          {i === open && (
            <ul className={styles.sub}>
              {subs.map(item => (
                <li key={item.slug}><Link href={categoryHref(item.slug)} prefetch={false}>{item.label}</Link></li>
              ))}
              {g.items.length > 0 && <li><Link href={categoryHref(g.slug)} prefetch={false}><b>View all products →</b></Link></li>}
              {!g.items.length && <li><Link href="/contact" prefetch={false}>Send us an enquiry</Link></li>}
            </ul>
          )}
          </Fragment>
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
