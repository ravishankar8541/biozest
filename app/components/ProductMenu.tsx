"use client";

import { useState } from "react";
import Link from "next/link";
import { categoryHref, type ProductGroup } from "../products/data";
import styles from "./ProductMenu.module.css";

export default function ProductMenu({ visible, groups }: { visible: boolean; groups: ProductGroup[] }) {
  const [active, setActive] = useState(0);
  const group = groups[active] ?? groups[0];

  return (
    <section id="product-menu" hidden={!visible} aria-label="Product categories" className={styles.panel}>
      <div className={styles.rail} role="tablist" aria-orientation="vertical">
        {groups.map((g, i) => (
          <button
            key={g.label}
            type="button"
            role="tab"
            id={`pm-tab-${i}`}
            aria-selected={i === active}
            aria-controls="pm-panel"
            className={styles.tab}
            data-active={i === active}
            onMouseEnter={() => { if (window.matchMedia("(hover: hover)").matches) setActive(i); }}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
          >
            <span className={styles.ico} aria-hidden="true">{g.icon}</span>
            <span className={styles.tabText}>
              <b>{g.label}</b>
              <small>{g.items.length} categories</small>
            </span>
            <svg className={styles.chev} viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
          </button>
        ))}
      </div>

      <div className={styles.body} role="tabpanel" id="pm-panel" aria-labelledby={`pm-tab-${active}`}>
        <div className={styles.head}>
          <div>
            <h3>{group.label}</h3>
            <p>{group.blurb}</p>
          </div>
        </div>
        <ul className={styles.list} key={group.label}>
          {group.items.map((item, i) => (
            <li key={item.slug} style={{ "--i": i } as React.CSSProperties}>
              <Link href={categoryHref(item.slug)} prefetch={false}>
                <span>{item.label}</span>
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
