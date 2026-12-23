"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ServiceProcess.module.css";

const P = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const steps = [
  {
    title: "Sourcing",
    text: "We check availability with suppliers for the medicine, strength and quantity you request.",
    icon: <><circle cx="11" cy="11" r="6.500" /><path d="m20 20-4.300-4.300" /></>,
  },
  {
    title: "Quality Control",
    text: "We compare product labels, pack sizes and expiry dates with the order details before dispatch.",
    icon: <><path d="M12 3 4 6v6c0 5 3.500 8 8 9 4.500-1 8-4 8-9V6l-8-3Z" /><path d="m9 12 2 2 4-4" /></>,
  },
  {
    title: "Storage & Handling",
    text: "We review storage instructions and plan suitable packaging for medicines that require temperature control.",
    icon: <><path d="M12 3v18M5 7.500l14 9M19 7.500l-14 9M9 4l3 2 3-2M9 20l3-2 3 2" /></>,
  },
  {
    title: "Distribution",
    text: "We coordinate delivery with the receiving team and prepare the paperwork for export orders.",
    icon: <><rect x="2" y="7" width="12" height="9" rx="1" /><path d="M14 10h4l3 3v3h-7" /><circle cx="7" cy="18" r="1.800" /><circle cx="17" cy="18" r="1.800" /></>,
  },
];

export default function ServiceProcess() {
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
          <span className={styles.eyebrow}>How it works</span>
          <h2 id="process-title">Our <em>Process</em></h2>
          <div className={styles.bar} />
          <p>How we coordinate your medicine supply, from the first availability check to delivery.</p>
        </header>
        <ol className={styles.steps}>
          <span aria-hidden="true" className={styles.track} />
          <span aria-hidden="true" className={styles.fill} />
          {steps.map(({ title, text, icon }, i) => (
            <li key={title} className={`${styles.step} ${i % 2 ? styles.odd : styles.even}`} style={{ "--i": i } as React.CSSProperties}>
              <span aria-hidden="true" className={styles.node}>0{i + 1}</span>
              <div className={styles.card}>
                <span aria-hidden="true" className={styles.ico}><svg viewBox="0 0 24 24" {...P}>{icon}</svg></span>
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
