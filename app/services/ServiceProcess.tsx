"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import type { servicesPageDefaults } from "@/lib/pageContent";
import styles from "./ServiceProcess.module.css";

const P = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

// icons stay in the order of the boxes; extra boxes start again from the first
const icons = [
  <Fragment key="0"><circle cx="11" cy="11" r="6.500" /><path d="m20 20-4.300-4.300" /></Fragment>,
  <Fragment key="1"><path d="M12 3 4 6v6c0 5 3.500 8 8 9 4.500-1 8-4 8-9V6l-8-3Z" /><path d="m9 12 2 2 4-4" /></Fragment>,
  <Fragment key="2"><path d="M12 3v18M5 7.500l14 9M19 7.500l-14 9M9 4l3 2 3-2M9 20l3-2 3 2" /></Fragment>,
  <Fragment key="3"><rect x="2" y="7" width="12" height="9" rx="1" /><path d="M14 10h4l3 3v3h-7" /><circle cx="7" cy="18" r="1.800" /><circle cx="17" cy="18" r="1.800" /></Fragment>,
];

export default function ServiceProcess({ content }: { content: typeof servicesPageDefaults }) {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} aria-labelledby="process-title" className={`${styles.outer} ${seen ? styles.in : ""}`}>
      <div className={styles.panel}>
        <span className={`${styles.orb} ${styles.o1}`} />
        <span className={`${styles.orb} ${styles.o2}`} />
        <header className={styles.head}>
          <span className={styles.eyebrow}>{content.processLabel}</span>
          <h2 id="process-title">{content.processTitle} <em>{content.processAccent}</em></h2>
          <div className={styles.bar} />
          <p>{content.processText}</p>
        </header>
        <ol className={styles.steps}>
          <span aria-hidden="true" className={styles.track} />
          <span aria-hidden="true" className={styles.fill} />
          {content.steps.map(({ title, text }, i) => (
            <li key={i} className={`${styles.step} ${i % 2 ? styles.odd : styles.even}`} style={{ "--i": i } as React.CSSProperties}>
              <span aria-hidden="true" className={styles.node}>0{i + 1}</span>
              <div className={styles.card}>
                <span aria-hidden="true" className={styles.ico}><svg viewBox="0 0 24 24" {...P}>{icons[i % icons.length]}</svg></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
