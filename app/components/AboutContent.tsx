"use client";

import { lines, type aboutPageDefaults } from "@/lib/pageContent";
import { telHref } from "@/lib/contact";
import Link from "next/link";
import { useEffect, useRef } from "react";
import styles from "./AboutContent.module.css";

const P = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const Ic = ({ children }: { children: React.ReactNode }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" {...P}>{children}</svg>
);

// icons stay in the order of the boxes; extra boxes start again from the first
const purposeIcons = [
  <Ic key="m"><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r="1" /></Ic>,
  <Ic key="v"><path d="M2 12s3.600-7 10-7 10 7 10 7-3.600 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></Ic>,
  <Ic key="a"><path d="M12 21s-7-4.500-7-10a4 4 0 0 1 7-2.500A4 4 0 0 1 19 11c0 5.500-7 10-7 10Z" /></Ic>,
];

const serveIcons = [
  <Ic key="doctor"><path d="M12 21s-7-4.500-7-10a4 4 0 0 1 7-2.500A4 4 0 0 1 19 11c0 5.500-7 10-7 10Z" /></Ic>,
  <Ic key="hospital"><path d="M4 21V8l8-5 8 5v13M9 21v-6h6v6M12 9v3M10.500 10.500h3" /></Ic>,
  <Ic key="retail"><path d="M4 9h16l-1-5H5L4 9ZM5 9v11h14V9M9 20v-6h6v6" /></Ic>,
  <Ic key="truck"><rect x="2" y="7" width="12" height="9" rx="1" /><path d="M14 10h4l3 3v3h-7" /><circle cx="7" cy="18" r="1.800" /><circle cx="17" cy="18" r="1.800" /></Ic>,
  <Ic key="globe"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></Ic>,
  <Ic key="people"><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v1M17 11a3 3 0 1 0 0-6M21 20v-1a5 5 0 0 0-3-4.500" /></Ic>,
];

const paragraphs = (text: string) => text.split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>);

export default function AboutContent({ phone, content: c }: { phone: string; content: typeof aboutPageDefaults }) {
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
              <img src={c.mainImage} alt="BioZest pharmacist" />
              <span aria-hidden="true" />
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.sub} src={c.smallImage} alt="Pharmaceutical vials" />
            <div className={styles.badge}><b>{c.sinceLabel}</b><strong>{c.sinceYear}</strong></div>
          </div>
          <div data-reveal style={d(150)} className={styles.copy}>
            <span className={styles.eyebrow}>{c.whoLabel}</span>
            <h2>{c.whoTitle} <em>{c.whoAccent}</em></h2>
            {paragraphs(c.whoText)}
            <ul className={styles.checks}>
              {c.checks.map((t) => (
                <li key={t}><span><svg viewBox="0 0 24 24" aria-hidden="true" {...P}><path d="m5 12 4 4 10-10" /></svg></span>{t}</li>
              ))}
            </ul>
            <Link href="/certificates" className={styles.creds}>
              {c.credentials.map(({ name, detail }) => (
                <span key={name}><b>{name}</b><small>{detail}</small></span>
              ))}
            </Link>
            <div className={styles.btns}>
              <Link href="/contact" className={styles.btn}>{c.touchButton} <span aria-hidden="true">→</span></Link>
              <a href={telHref(phone)} className={`${styles.btn} ${styles.ghost}`}>Call {phone}</a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className={styles.stats} data-reveal>
        <div className={styles.statsGrid}>
          {c.stats.map((s, i) => {
            const counted = String(s.value).match(/^(\d+)(.*)$/); // a leading number counts up
            return (
              <div key={i} className={styles.stat} style={d(i * 120)}>
                <strong>
                  {counted ? (<><span data-count={counted[1]}>0</span>{counted[2]}</>) : s.value}
                </strong>
                <span>{s.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mission, Vision & Values */}
      <section className={`${styles.sec} ${styles.mvSec}`}>
        <span className={`${styles.mvOrb} ${styles.mvo1}`} aria-hidden="true" />
        <span className={`${styles.mvOrb} ${styles.mvo2}`} aria-hidden="true" />
        <div className={styles.inner}>
          <div className={styles.head} data-reveal>
            <span className={styles.eyebrow}>{c.purposeLabel}</span>
            <h2>{c.purposeTitle} <em>{c.purposeAccent}</em></h2>
            <p>{c.purposeText}</p>
          </div>
          <div className={styles.mv}>
            {c.purpose.map((card, i) => (
              <article key={i} className={styles.mvCard} data-reveal style={d(i * 160)}
                onMouseMove={(e) => {
                  const el = e.currentTarget; const r = el.getBoundingClientRect();
                  const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
                  el.style.setProperty("--mx", `${x * 100}%`); el.style.setProperty("--my", `${y * 100}%`);
                  el.style.setProperty("--ry", `${(x - 0.5) * 8}deg`); el.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
                }}
                onMouseLeave={(e) => { e.currentTarget.style.setProperty("--rx", "0deg"); e.currentTarget.style.setProperty("--ry", "0deg"); }}>
                <svg className={styles.mvBorder} aria-hidden="true"><rect x="1" y="1" rx="22" ry="22" /></svg>
                <div className={styles.mvTop}>
                  <span className={styles.mvLetter}>{card.letter}</span>
                  <span className={styles.mvIcon} aria-hidden="true">{purposeIcons[i % purposeIcons.length]}</span>
                </div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                <ul className={styles.mvTags}>{lines(card.tags).map((t) => <li key={t}>{t}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className={styles.sec}>
        <div className={styles.inner}>
          <div className={styles.head} data-reveal>
            <span className={styles.eyebrow}>{c.teamLabel}</span>
            <h2>{c.teamTitle} <em>{c.teamAccent}</em></h2>
            <p>{c.teamText}</p>
          </div>
          <div className={styles.team}>
            {c.team.map((m, i) => (
              <figure key={i} className={styles.member} data-reveal style={d((i % 5) * 90)}>
                <div className={styles.photo}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.image || undefined} alt={`${m.name}, ${m.role}`} width={428} height={534} loading="lazy" />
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
            <img src={c.eventImage} alt={c.eventTitle} width={1200} height={900} loading="lazy" />
            <span className={styles.tag}>{c.eventTag}</span>
          </div>
          <div className={styles.otext} data-reveal style={d(150)}>
            <span className={styles.eyebrow}>{c.eventLabel}</span>
            <h3>{c.eventTitle}</h3>
            {paragraphs(c.eventText)}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className={styles.sec}>
        <div className={styles.inner}>
          <div className={styles.head} data-reveal>
            <span className={styles.eyebrow}>{c.processLabel}</span>
            <h2>{c.processTitle} <em>{c.processAccent}</em> {c.processEnd}</h2>
          </div>
          <div className={styles.steps}>
            {c.steps.map((s, i) => (
              <div key={i} className={styles.step} data-reveal style={d(i * 140)}>
                <span className={styles.sn}>{String(i + 1).padStart(2, "0")}</span>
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
            <span className={styles.eyebrow}>{c.serveLabel}</span>
            <h2>{c.serveTitle} <em>{c.serveAccent}</em></h2>
            <p>{c.serveText}</p>
          </div>
          <div className={styles.serve}>
            {c.serve.map((s, i) => (
              <div key={i} className={styles.sCard} data-reveal style={d((i % 3) * 120 + Math.floor(i / 3) * 140)}
                onMouseMove={(e) => {
                  const el = e.currentTarget; const r = el.getBoundingClientRect();
                  const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
                  el.style.setProperty("--mx", `${x * 100}%`); el.style.setProperty("--my", `${y * 100}%`);
                  el.style.setProperty("--ry", `${(x - 0.5) * 7}deg`); el.style.setProperty("--rx", `${(0.5 - y) * 7}deg`);
                }}
                onMouseLeave={(e) => { e.currentTarget.style.setProperty("--rx", "0deg"); e.currentTarget.style.setProperty("--ry", "0deg"); }}>
                <span className={styles.sNum} aria-hidden="true">0{i + 1}</span>
                <span className={styles.sIco}>{serveIcons[i % serveIcons.length]}</span>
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
            <span className={styles.eyebrow}>{c.lifeLabel}</span>
            <h2>{c.lifeTitle} <em>{c.lifeAccent}</em></h2>
            <p>{c.lifeText}</p>
          </div>
          <div className={styles.life} data-reveal>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.lifeImage} alt="BioZest Healthcare team on a group outing" width={1600} height={718} loading="lazy" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.sec}>
        <div className={styles.inner}>
          <div className={styles.cta} data-reveal>
            <div>
              <h2>{c.ctaTitle}</h2>
              <p>{c.ctaText}</p>
            </div>
            <div className={styles.btns}>
              <Link href="/contact" className={`${styles.btn} ${styles.white}`}>{c.ctaContact} <span aria-hidden="true">→</span></Link>
              <a href={telHref(phone)} className={`${styles.btn} ${styles.outline}`}>{c.ctaCall}</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
