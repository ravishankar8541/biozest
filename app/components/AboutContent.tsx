"use client";

import { team } from "@/lib/team";
import { telHref } from "@/lib/contact";
import Link from "next/link";
import { useEffect, useRef } from "react";
import styles from "./AboutContent.module.css";

const P = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const Ic = ({ children }: { children: React.ReactNode }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" {...P}>{children}</svg>
);

const stats = [
  { to: 13, suffix: "+", label: "Years of Experience" },
  { to: 3, suffix: "", label: "Core Product Ranges" },
  { to: 24, suffix: "x7", label: "Customer Support" },
  { to: 0, text: "Global", label: "Export Reach" },
];

// Each of these has its certificate on the /certificates page.
const credentials = [
  ["Drug Licence", "Wholesale, Form 20B"],
  ["ISO 9001:2015", "Quality management"],
  ["GST Registered", "Since 2017"],
  ["IEC Holder", "Import-export code"],
  ["FSSAI", "Registered"],
  ["Pvt. Ltd.", "Incorporated 2013"],
];

const steps = [
  { n: "01", title: "Share your requirement", text: "Send us the medicine name, strength, quantity and destination." },
  { n: "02", title: "Availability & quotation", text: "We confirm stock and share a clear, competitive quote quickly." },
  { n: "03", title: "Documentation & packing", text: "Paperwork is prepared and products are packed to protect quality." },
  { n: "04", title: "Delivery & support", text: "Your order is dispatched and our team stays with you until it arrives." },
];

const serve = [
  { title: "Doctors", text: "Reliable access to the medicines your patients need.", icon: <Ic><path d="M12 21s-7-4.500-7-10a4 4 0 0 1 7-2.500A4 4 0 0 1 19 11c0 5.500-7 10-7 10Z" /></Ic> },
  { title: "Hospitals & Clinics", text: "Consistent institutional supply with dependable timelines.", icon: <Ic><path d="M4 21V8l8-5 8 5v13M9 21v-6h6v6M12 9v3M10.500 10.500h3" /></Ic> },
  { title: "Retailers", text: "Stock your pharmacy with quality products at fair pricing.", icon: <Ic><path d="M4 9h16l-1-5H5L4 9ZM5 9v11h14V9M9 20v-6h6v6" /></Ic> },
  { title: "Distributors", text: "Bulk quantities and steady availability for your network.", icon: <Ic><rect x="2" y="7" width="12" height="9" rx="1" /><path d="M14 10h4l3 3v3h-7" /><circle cx="7" cy="18" r="1.800" /><circle cx="17" cy="18" r="1.800" /></Ic> },
  { title: "Importers", text: "Export documentation guidance for your country.", icon: <Ic><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></Ic> },
  { title: "Patients & Caregivers", text: "Help finding a medicine and where to source it.", icon: <Ic><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v1M17 11a3 3 0 1 0 0-6M21 20v-1a5 5 0 0 0-3-4.500" /></Ic> },
];



export default function AboutContent({ phone }: { phone: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const nodes = Array.from(el.querySelectorAll<HTMLElement>("[data-reveal]"));
    const run = (n: HTMLElement) => {
      n.classList.add(styles.in);
      n.querySelectorAll<HTMLElement>("[data-count]").forEach((c) => {
        const to = Number(c.dataset.count); const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min((t - t0) / 1400, 1);
          c.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    };
    if (!("IntersectionObserver" in window)) { nodes.forEach(run); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { run(e.target as HTMLElement); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  const d = (n: number) => ({ "--d": `${n}ms` }) as React.CSSProperties;

  return (
    <div ref={root} className={styles.page}>
      {/* Who we are */}
      <section className={styles.sec}>
        <div className={`${styles.inner} ${styles.who}`}>
          <div className={styles.collage} data-reveal>
            <div className={styles.blob} />
            <div className={styles.main}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/about-pharmacist.webp" alt="BioZest pharmacist" />
              <span aria-hidden="true" />
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.sub} src="/about-vials.webp" alt="Pharmaceutical vials" />
            <div className={styles.badge}><b>Since</b><strong>2013</strong></div>
          </div>
          <div data-reveal style={d(150)} className={styles.copy}>
            <span className={styles.eyebrow}>Who we are</span>
            <h2>Trusted pharmaceutical supply, <em>delivered with care</em></h2>
            <p>BioZest Healthcare Pvt. Ltd. is a New Delhi based wholesaler, distributor and exporter of pharmaceutical medicines, incorporated in 2013. We source and supply injections, tablets, capsules and infusions, including anti-cancer, antibiotic, antifungal, nephrology, IVF and critical care medicines.</p>
            <p>Hospitals, healthcare institutions, pharmacies, distributors and international buyers come to us for careful sourcing, clear pricing and dependable supply.</p>
            <ul className={styles.checks}>
              {["Quality-checked medicines", "Clear and fair pricing", "Export documentation support", "Round-the-clock phone assistance"].map((t) => (
                <li key={t}><span><svg viewBox="0 0 24 24" aria-hidden="true" {...P}><path d="m5 12 4 4 10-10" /></svg></span>{t}</li>
              ))}
            </ul>
            <Link href="/certificates" className={styles.creds}>
              {credentials.map(([name, detail]) => (
                <span key={name}><b>{name}</b><small>{detail}</small></span>
              ))}
            </Link>
            <div className={styles.btns}>
              <Link href="/contact" className={styles.btn}>Get in Touch <span aria-hidden="true">→</span></Link>
              <a href={telHref(phone)} className={`${styles.btn} ${styles.ghost}`}>Call {phone}</a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className={styles.stats} data-reveal>
        <div className={styles.statsGrid}>
          {stats.map((s, i) => (
            <div key={s.label} className={styles.stat} style={d(i * 120)}>
              <strong>
                {s.text ? s.text : (<><span data-count={s.to}>0</span>{s.suffix}</>)}
              </strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Mission, Vision & Values */}
      <section className={`${styles.sec} ${styles.mvSec}`}>
        <span className={`${styles.mvOrb} ${styles.mvo1}`} aria-hidden="true" />
        <span className={`${styles.mvOrb} ${styles.mvo2}`} aria-hidden="true" />
        <div className={styles.inner}>
          <div className={styles.head} data-reveal>
            <span className={styles.eyebrow}>Our purpose</span>
            <h2>Our Mission, Vision &amp; <em>Values</em></h2>
            <p>BioZest Healthcare supplies quality pharmaceutical injections, tablets, capsules and infusion solutions, and we focus on products that are reliable, fairly priced and handled with care for everyone who depends on them.</p>
          </div>
          <div className={styles.mv}>
            {[
              { l: "M", t: "Our Mission", p: "Our mission is to improve patients' quality of life by making innovative, high-quality medicines easier to find, fairly priced and reliably delivered.", tags: ["Access", "Affordability", "Care"],
                icon: <Ic><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r="1" /></Ic> },
              { l: "V", t: "Our Vision", p: "Our vision is to be a leading and trusted pharmaceutical company in New Delhi, known for quality products, honest dealing and a range that helps people live healthier lives.", tags: ["Trust", "Quality", "Growth"],
                icon: <Ic><path d="M2 12s3.600-7 10-7 10 7 10 7-3.600 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></Ic> },
              { l: "V", t: "Our Values", p: "We put customers first, care about the growth and welfare of our team, and never compromise on quality. Every enquiry and every order is handled with honesty and responsibility.", tags: ["Integrity", "Customers first", "Quality"],
                icon: <Ic><path d="M12 21s-7-4.500-7-10a4 4 0 0 1 7-2.500A4 4 0 0 1 19 11c0 5.500-7 10-7 10Z" /></Ic> },
            ].map((c, i) => (
              <article key={c.t} className={styles.mvCard} data-reveal style={d(i * 160)}
                onMouseMove={(e) => {
                  const el = e.currentTarget; const r = el.getBoundingClientRect();
                  const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
                  el.style.setProperty("--mx", `${x * 100}%`); el.style.setProperty("--my", `${y * 100}%`);
                  el.style.setProperty("--ry", `${(x - 0.5) * 8}deg`); el.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
                }}
                onMouseLeave={(e) => { e.currentTarget.style.setProperty("--rx", "0deg"); e.currentTarget.style.setProperty("--ry", "0deg"); }}>
                <svg className={styles.mvBorder} aria-hidden="true"><rect x="1" y="1" rx="22" ry="22" /></svg>
                <div className={styles.mvTop}>
                  <span className={styles.mvLetter}>{c.l}</span>
                  <span className={styles.mvIcon} aria-hidden="true">{c.icon}</span>
                </div>
                <h3>{c.t}</h3>
                <p>{c.p}</p>
                <ul className={styles.mvTags}>{c.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className={styles.sec}>
        <div className={styles.inner}>
          <div className={styles.head} data-reveal>
            <span className={styles.eyebrow}>Our people</span>
            <h2>Meet Our <em>Team</em></h2>
            <p>The people behind every enquiry, quotation and delivery at BioZest Healthcare.</p>
          </div>
          <div className={styles.team}>
            {team.map((m, i) => (
              <figure key={m.img} className={styles.member} data-reveal style={d((i % 5) * 90)}>
                <div className={styles.photo}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/team/${m.img}.webp`} alt={`${m.name}, ${m.role}`} width={428} height={534} loading="lazy" />
                </div>
                <figcaption><strong>{m.name}</strong><span>{m.role}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Exhibition */}
      <section className={`${styles.sec} ${styles.tint}`}>
        <div className={`${styles.inner} ${styles.offer}`}>
          <div className={styles.shot} data-reveal>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/team/iphex.webp" alt="BioZest Healthcare team at the iPHEX pharma exhibition" width={1200} height={900} loading="lazy" />
            <span className={styles.tag}>iPHEX</span>
          </div>
          <div className={styles.otext} data-reveal style={d(150)}>
            <span className={styles.eyebrow}>Exhibitions &amp; events</span>
            <h3>Our team at iPHEX</h3>
            <p>We visited iPHEX, the pharmaceutical exhibition organised by Pharmexcil with the support of the Ministry of Commerce &amp; Industry, Government of India.</p>
            <p>Events like this help us meet industry partners, follow new developments in the pharma sector and serve our domestic and export customers better.</p>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className={styles.sec}>
        <div className={styles.inner}>
          <div className={styles.head} data-reveal>
            <span className={styles.eyebrow}>How we work</span>
            <h2>A simple, <em>transparent</em> process</h2>
          </div>
          <div className={styles.steps}>
            {steps.map((s, i) => (
              <div key={s.n} className={styles.step} data-reveal style={d(i * 140)}>
                <span className={styles.sn}>{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who we serve */}
      <section className={`${styles.sec} ${styles.tint} ${styles.serveSec}`}>
        <span className={`${styles.mvOrb} ${styles.mvo1}`} aria-hidden="true" />
        <span className={`${styles.mvOrb} ${styles.mvo2}`} aria-hidden="true" />
        <div className={styles.inner}>
          <div className={`${styles.head} ${styles.headWide}`} data-reveal>
            <span className={styles.eyebrow}>Who we serve</span>
            <h2>Partners across the <em>healthcare chain</em></h2>
            <p>From the doctor&apos;s clinic to the importer&apos;s warehouse, we support every link in the medicine supply chain.</p>
          </div>
          <div className={styles.serve}>
            {serve.map((s, i) => (
              <div key={s.title} className={styles.sCard} data-reveal style={d((i % 3) * 120 + Math.floor(i / 3) * 140)}
                onMouseMove={(e) => {
                  const el = e.currentTarget; const r = el.getBoundingClientRect();
                  const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
                  el.style.setProperty("--mx", `${x * 100}%`); el.style.setProperty("--my", `${y * 100}%`);
                  el.style.setProperty("--ry", `${(x - 0.5) * 7}deg`); el.style.setProperty("--rx", `${(0.5 - y) * 7}deg`);
                }}
                onMouseLeave={(e) => { e.currentTarget.style.setProperty("--rx", "0deg"); e.currentTarget.style.setProperty("--ry", "0deg"); }}>
                <span className={styles.sNum} aria-hidden="true">0{i + 1}</span>
                <span className={styles.sIco}>{s.icon}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className={styles.sLine} aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Life at BioZest */}
      <section className={styles.sec}>
        <div className={styles.inner}>
          <div className={styles.head} data-reveal>
            <span className={styles.eyebrow}>Life at BioZest</span>
            <h2>Growing and celebrating <em>together</em></h2>
            <p>A supportive team makes better service. We make time to celebrate our work and each other.</p>
          </div>
          <div className={styles.life} data-reveal>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/team/life.webp" alt="BioZest Healthcare team on a group outing" width={1600} height={718} loading="lazy" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.sec}>
        <div className={styles.inner}>
          <div className={styles.cta} data-reveal>
            <div>
              <h2>Looking for a reliable medicine supplier?</h2>
              <p>Tell us what you need and our team will get back with availability and pricing.</p>
            </div>
            <div className={styles.btns}>
              <Link href="/contact" className={`${styles.btn} ${styles.white}`}>Contact Us <span aria-hidden="true">→</span></Link>
              <a href={telHref(phone)} className={`${styles.btn} ${styles.outline}`}>Call Now</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
