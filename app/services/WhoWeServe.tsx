"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import type { servicesPageDefaults } from "@/lib/pageContent";
import styles from "./WhoWeServe.module.css";

const P = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;

// icons stay in the order of the boxes; extra boxes start again from the first
const icons = [
  <Fragment key="0"><path d="M4 21V8l8-5 8 5v13" /><path d="M9 21v-6h6v6M12 9v3M10.500 10.500h3" /></Fragment>,
  <Fragment key="1"><path d="M4 9h16l-1-5H5L4 9Z" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></Fragment>,
  <Fragment key="2"><circle cx="12" cy="8" r="3.500" /><path d="M5 21v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1M12 12v3" /></Fragment>,
  <Fragment key="3"><rect x="2" y="7" width="12" height="9" rx="1" /><path d="M14 10h4l3 3v3h-7" /><circle cx="7" cy="18" r="1.800" /><circle cx="17" cy="18" r="1.800" /></Fragment>,
  <Fragment key="4"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></Fragment>,
  <Fragment key="5"><path d="M12 21s-7-4.500-7-10a4 4 0 0 1 7-2.500A4 4 0 0 1 19 11c0 5.500-7 10-7 10Z" /></Fragment>,
];

export default function WhoWeServe({ content }: { content: typeof servicesPageDefaults }) {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} aria-labelledby="serve-title" className={`${styles.sec} ${seen ? styles.in : ""}`}>
      <div className={styles.inner}>
        <header className={styles.head}>
          <span className={styles.eyebrow}>{content.serveLabel}</span>
          <h2 id="serve-title">{content.serveTitle} <em>{content.serveAccent}</em></h2>
          <div className={styles.bar} />
          <p>{content.serveText}</p>
        </header>
        <div className={styles.grid}>
          {content.serve.map((it, i) => (
            <article key={i} className={`${styles.card} ${i % 2 ? styles.alt : styles.main}`} style={{ "--d": `${(i % 3) * 120 + Math.floor(i / 3) * 150}ms` } as React.CSSProperties}
              onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`); e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`); }}>
              <span className={styles.num} aria-hidden="true">0{i + 1}</span>
              <span className={styles.ico} aria-hidden="true"><svg viewBox="0 0 24 24" {...P}>{icons[i % icons.length]}</svg></span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
