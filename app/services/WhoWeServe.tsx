"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./WhoWeServe.module.css";

const P = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const items = [
  { title: "Hospitals & Medical Centers",
    text: "We supply oncology, antibiotic and infusion medicines to hospitals and medical centers, so teams have what they need for patient care.",
    icon: <><path d="M4 21V8l8-5 8 5v13" /><path d="M9 21v-6h6v6M12 9v3M10.500 10.500h3" /></> },
  { title: "Retail Pharmacies",
    text: "We help independent pharmacies and pharmacy chains keep steady stock of both everyday and specialty medicines.",
    icon: <><path d="M4 9h16l-1-5H5L4 9Z" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></> },
  { title: "Oncology & Specialty Clinics",
    text: "We provide anticancer injections and other specialty medicines to oncology centers, dialysis units and specialty clinics.",
    icon: <><circle cx="12" cy="8" r="3.500" /><path d="M5 21v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1M12 12v3" /></> },
  { title: "Distributors & Wholesalers",
    text: "We support distribution partners with bulk quantities, clear pricing and dependable availability across product ranges.",
    icon: <><rect x="2" y="7" width="12" height="9" rx="1" /><path d="M14 10h4l3 3v3h-7" /><circle cx="7" cy="18" r="1.800" /><circle cx="17" cy="18" r="1.800" /></> },
  { title: "International Importers",
    text: "We guide importers through export documentation, packaging and temperature-controlled shipping for medicines sent abroad.",
    icon: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></> },
  { title: "Patients & Caregivers",
    text: "We help families and caregivers find a specific medicine and connect them with the right supply and assistance information.",
    icon: <><path d="M12 21s-7-4.500-7-10a4 4 0 0 1 7-2.500A4 4 0 0 1 19 11c0 5.500-7 10-7 10Z" /></> },
];

export default function WhoWeServe() {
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
          <span className={styles.eyebrow}>Our clients</span>
          <h2 id="serve-title">Who We <em>Serve</em></h2>
          <div className={styles.bar} />
          <p>BioZest Healthcare supplies pharmaceutical products to a wide range of healthcare organizations in India and abroad.</p>
        </header>
        <div className={styles.grid}>
          {items.map((it, i) => (
            <article key={it.title} className={`${styles.card} ${i % 2 ? styles.alt : styles.main}`} style={{ "--d": `${(i % 3) * 120 + Math.floor(i / 3) * 150}ms` } as React.CSSProperties}
              onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`); e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`); }}>
              <span className={styles.num} aria-hidden="true">0{i + 1}</span>
              <span className={styles.ico} aria-hidden="true"><svg viewBox="0 0 24 24" {...P}>{it.icon}</svg></span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
