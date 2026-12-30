"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import styles from "./ContactSection.module.css";
import { localPhone, telHref, waHref } from "@/lib/contact";
import { defaultSettings } from "@/lib/defaults";

const officeName = "BioZest Healthcare Pvt. Ltd.";
const officePin = "28.70104,77.09777";

// Directions and map links for the address saved in the admin. The exact map pin and the
// short caption belong to the built-in address only.
function office(address: string) {
  const builtIn = address === defaultSettings.address;
  const query = builtIn ? officePin : encodeURIComponent(address);
  return {
    short: builtIn ? "Sector 5, Rohini, New Delhi" : address,
    directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${officeName}, ${address}`)}`,
    embed: `https://maps.google.com/maps?q=${query}&z=16&output=embed`,
    search: `https://www.google.com/maps/search/?api=1&query=${query}`,
  };
}

// taken from Admin → Logo & site settings
type Details = { phone1: string; phone2: string; email: string; address: string };

const P = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const Svg = ({ children }: { children: React.ReactNode }) => (
  <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" {...P}>{children}</svg>
);

const cards = ({ phone1, phone2, email, address }: Details) => [
  { title: "Call us", text: phone1, sub: phone2, cta: "Call our team", href: telHref(phone1),
    icon: <Svg><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></Svg> },
  { title: "Email us", text: email, cta: "Write to us", href: "mailto:" + email,
    icon: <Svg><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></Svg> },
  { title: "WhatsApp", text: phone1, cta: "Start a chat", href: waHref(phone1), external: true,
    icon: <Svg><path d="M20 12a8 8 0 0 1-11.7 7.1L4 20l1-4.1A8 8 0 1 1 20 12Z" /><path d="M9 9.5c.3 2 2.200 4 4.500 4.500l1.200-1.200-1.800-.9-.8.6a4 4 0 0 1-1.700-1.700l.6-.8-.9-1.800L9 9.500Z" /></Svg> },
  { title: "Visit our office", text: office(address).short, cta: "Get directions", href: office(address).directions, external: true,
    icon: <Svg><path d="M12 21s7-6.500 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12Z" /><circle cx="12" cy="9" r="2.500" /></Svg> },
];

const features = [
  { n: "01", title: "24x7 Support", text: "Phone assistance round the clock for urgent requirements.",
    icon: <Svg><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Svg> },
  { n: "02", title: "Worldwide Export", text: "Documentation guidance for shipments to your country.",
    icon: <Svg><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></Svg> },
  { n: "03", title: "Cold Chain Care", text: "Temperature-sensitive products packed and shipped with care.",
    icon: <Svg><path d="M12 3v18M5 7.500l14 9M19 7.500l-14 9M9 4l3 2 3-2M9 20l3-2 3 2" /></Svg> },
  { n: "04", title: "Quality Assured", text: "Medicines sourced and supplied to rigorous quality standards.",
    icon: <Svg><path d="M12 3 4 6v6c0 5 3.500 8 8 9 4.500-1 8-4 8-9V6l-8-3Z" /><path d="m9 12 2 2 4-4" /></Svg> },
];

export default function ContactSection(details: Details) {
  const { phone1, phone2, address } = details;
  const root = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [ok, setOk] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el || !("IntersectionObserver" in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setPending(true); setMessage(""); setOk(false);
    try {
      const response = await fetch("/api/appointments", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data),
      });
      if (response.status === 400) { setMessage("Please check your name, email, phone number and message."); return; }
      if (response.status !== 201) throw new Error();
      form.reset(); setOk(true);
      setMessage("Request received. Our team will contact you shortly.");
    } catch {
      setMessage("We couldn't save your request. Please try again or call " + localPhone(phone1) + ".");
    } finally { setPending(false); }
  }


  async function copyAddress() {
    try { await navigator.clipboard.writeText(address); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
  }

  const d = (n: number) => ({ "--d": `${n}ms` }) as React.CSSProperties;

  return (
    <section ref={root} id="contact" className={`${styles.wrap} ${seen ? styles.in : ""}`} aria-label="Contact details and enquiry form">
      <div className={styles.inner}>
        <div className={styles.cards}>
          {cards(details).map((c, i) => (
            <a key={c.title} href={c.href} className={`${styles.card} ${styles.reveal}`} style={d(i * 100)}
               onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`); e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`); }}
               {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              <span className={styles.ico}>{c.icon}</span>
              <span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                {c.sub && <p>{c.sub}</p>}
                <span className={styles.cta}>{c.cta} <b aria-hidden="true">↗</b></span>
              </span>
            </a>
          ))}
        </div>

        <div id="enquiry" className={styles.grid}>
          <div className={`${styles.panel} ${styles.formPanel} ${styles.reveal}`} style={d(100)}>
            <div className={styles.formHead}>
              <span className={styles.eyebrow}>Get in touch</span>
              <h2>How can we help?</h2>
              <p className={styles.lead}>Include the medicine name, strength, quantity and destination so our team can respond to your enquiry.</p>
            </div>

            {ok ? (
              <div className={styles.success} role="status">
                <svg viewBox="0 0 52 52" className={styles.tick} aria-hidden="true"><circle cx="26" cy="26" r="24" /><path d="m15 27 8 8 14-16" /></svg>
                <h3>Thank you!</h3>
                <p>{message}</p>
                <button type="button" className={styles.again} onClick={() => { setOk(false); setMessage(""); }}>Send another enquiry</button>
              </div>
            ) : (
              <form onSubmit={submit} className={styles.form}>
                <div className={styles.field}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" {...P}><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" /></svg>
                  <input id="f-first" name="first" placeholder=" " autoComplete="given-name" maxLength={80} required />
                  <label htmlFor="f-first">First name</label><i className={styles.ok} />
                </div>
                <div className={styles.field}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" {...P}><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" /></svg>
                  <input id="f-last" name="last" placeholder=" " autoComplete="family-name" maxLength={80} required />
                  <label htmlFor="f-last">Last name</label><i className={styles.ok} />
                </div>
                <div className={styles.field}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" {...P}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
                  <input id="f-email" type="email" name="email" placeholder=" " autoComplete="email" maxLength={150} required />
                  <label htmlFor="f-email">Email address</label><i className={styles.ok} />
                </div>
                <div className={styles.field}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" {...P}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
                  <input id="f-phone" type="tel" name="phone" placeholder=" " autoComplete="tel" maxLength={24} required />
                  <label htmlFor="f-phone">Phone (with country code)</label><i className={styles.ok} />
                </div>
                <div className={`${styles.field} ${styles.area} ${styles.full}`}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" {...P}><path d="M4 5h16v11H9l-5 4z" /><path d="M8 9h8M8 12h5" /></svg>
                  <textarea id="f-msg" name="message" placeholder=" " rows={4} maxLength={2000} required />
                  <label htmlFor="f-msg">Medicine name, strength, quantity &amp; destination</label>
                </div>

                <button className={`${styles.send} ${styles.full}`} disabled={pending}>
                  {pending ? <><span className={styles.spin} /> Submitting...</> : <>Send Enquiry <span aria-hidden="true">→</span></>}
                </button>
                {message && <p className={`${styles.status} ${styles.full}`} data-state="error" role="alert">{message}</p>}
              </form>
            )}
          </div>

          <div className={`${styles.panel} ${styles.office} ${styles.reveal}`} style={d(250)}>
            <div className={styles.officeHead}>
              <span className={styles.eyebrowL}>Corporate office</span>
              <h3>{officeName}</h3>
              <ul className={styles.rows}>
                <li>
                  <span className={styles.ri}><svg aria-hidden="true" viewBox="0 0 24 24" {...P}><path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12Z" /><circle cx="12" cy="9" r="2.5" /></svg></span>
                  <address>{address}</address>
                </li>
                <li>
                  <span className={styles.ri}><svg aria-hidden="true" viewBox="0 0 24 24" {...P}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg></span>
                  <span><a href={telHref(phone1)}>{phone1}</a> · <a href={telHref(phone2)}>{phone2}</a></span>
                </li>
                <li>
                  <span className={styles.ri}><svg aria-hidden="true" viewBox="0 0 24 24" {...P}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg></span>
                  <span><span className={styles.dot} /> Open 24 hours · Export enquiries welcome</span>
                </li>
              </ul>
              <div className={styles.oact}>
                <a className={styles.obtn} href={office(address).directions} target="_blank" rel="noopener noreferrer">Get Directions <span aria-hidden="true">→</span></a>
                <button type="button" className={`${styles.obtn} ${styles.obtnGhost}`} onClick={copyAddress}>{copied ? "Copied ✓" : "Copy address"}</button>
              </div>
            </div>
            <div className={styles.supportPhoto}>
              <Image src="/contact-support.png" alt="Customer support executive on a headset call"
                fill sizes="(max-width: 960px) 100vw, 550px" />
            </div>
          </div>
        </div>
      </div>

      <div className={`${styles.stripWrap} ${styles.reveal}`} style={d(100)}>
        <div className={styles.strip}>
          {features.map((f, i) => (
            <div key={f.n} className={styles.feat} style={{ "--i": i } as React.CSSProperties}>
              <span className={styles.fico}>{f.icon}</span>
              <b>{f.title}</b>
              <small>{f.text}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function OfficeMap({ address }: { address: string }) {
  const map = office(address);
  return (
    <section id="office-map" aria-labelledby="office-title" className="mt-16 scroll-mt-28 px-[clamp(16px,4vw,48px)] pb-12 lg:mt-24">
      <div className="mx-auto flex max-w-[var(--page-width)] flex-wrap items-center justify-between gap-4">
        <div>
          <h2 id="office-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">Find our office</h2>
          <p className="mt-2 max-w-2xl text-muted">{address}</p>
        </div>
        <a className="rounded-full border border-line px-6 py-3 font-semibold text-brand hover:bg-tint"
          href={map.directions} target="_blank" rel="noopener noreferrer">Get directions →</a>
      </div>
      <div className={styles.mapFrame}>
        <div className={styles.mapBox}>
          <iframe title="BioZest Healthcare location map" src={map.embed}
            loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          <a className={styles.mapTag} href={map.search} target="_blank" rel="noopener noreferrer">
            <span className={styles.mapPlace}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span><strong>{officeName}</strong>{map.short}</span>
            </span>
            <span className={styles.mapAction}>Open in Google Maps <span aria-hidden="true">↗</span></span>
          </a>
        </div>
      </div>
    </section>
  );
}
