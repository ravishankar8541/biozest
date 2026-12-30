"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import { categoryHref, type ProductGroup } from "../products/data";
import styles from "./ProductMenu.module.css";

export default function ProductMenu({ visible, groups }: { visible: boolean; groups: ProductGroup[] }) {
  const [active, setActive] = useState(0);
  const group = groups[active] ?? groups[0];
  // small screens: the divisions are an accordion, all closed to begin with
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="product-menu" hidden={!visible} aria-label="Product categories" className={styles.panel}>
      <div className={styles.rail} role="tablist" aria-orientation="vertical">
        {groups.map((g, i) => (
          <Fragment key={g.label}>
          <button
            type="button"
            role="tab"
            id={`pm-tab-${i}`}
            aria-selected={i === active}
            aria-controls="pm-panel"
            className={styles.tab}
            data-active={i === active}
            data-open={i === open}
            onMouseEnter={() => { if (window.matchMedia("(hover: hover)").matches) setActive(i); }}
            onFocus={() => setActive(i)}
            onClick={(e) => {
              const tab = e.currentTarget;
              setActive(i);
              setOpen(i === open ? null : i);
              // a list closing above can push the tapped row out of view
              if (window.matchMedia("(max-width: 1359px)").matches) requestAnimationFrame(() => tab.scrollIntoView({ block: "nearest" }));
            }}
          >
            <span className={styles.ico} aria-hidden="true">{g.icon}</span>
            <span className={styles.tabText}>
              <b>{g.label}</b>
              <small>{g.items.length ? `${g.items.length} ${g.items.length > 1 ? "categories" : "category"}` : "On enquiry"}</small>
            </span>
            <svg className={styles.chev} viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
          </button>
          {i === open && (
            <ul className={styles.sub}>
              {g.items.map(item => (
                <li key={item.slug}><Link href={categoryHref(item.slug)} prefetch={false}>{item.label}</Link></li>
              ))}
              {!g.items.length && <li><Link href="/contact" prefetch={false}>Send us an enquiry</Link></li>}
            </ul>
          )}
          </Fragment>
        ))}
      </div>

      <div className={styles.body} role="tabpanel" id="pm-panel" aria-labelledby={`pm-tab-${active}`}>
        <div className={styles.head}>
          <div>
            <h3>{group.label}</h3>
            <p>{group.blurb}</p>
          </div>
        </div>
        {!group.items.length && (
          <p className={styles.empty}>Looking for a medicine from this division? <Link href="/contact" prefetch={false}>Send us an enquiry</Link>.</p>
        )}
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
