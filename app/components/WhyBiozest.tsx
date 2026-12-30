"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { localPhone, telHref } from "@/lib/contact";
import { externalImage } from "@/lib/media";

function Counter({ value, suffix, meter = false, label = "" }: { value: number; suffix: string; meter?: boolean; label?: string }) {
  const ref = useRef<HTMLElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !("IntersectionObserver" in window)) return;

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const begin = performance.now();
      function tick(now: number) {
        const t = Math.min(1, (now - begin) / 1200);
        setDisplay(Math.round(value - value * (1 - t) ** 2));
        if (t < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  if (meter) {
    return (
      <div className="mb-9 max-w-[620px] max-sm:mb-4">
        <div className="mb-3 flex items-center justify-between gap-3 text-lg font-semibold text-wine max-sm:mb-1.5 max-sm:text-[13px]">
          <span>{label}</span>
          <strong ref={ref} className="tabular-nums text-brand">{display}{suffix}</strong>
        </div>
        <div className="h-2.5 overflow-hidden rounded-full bg-brand/10 max-sm:h-1.5" aria-hidden="true">
          <div className="h-full rounded-full bg-linear-to-r from-brand to-berry"
            style={{ width: display + "%" }} />
        </div>
      </div>
    );
  }

  return <strong ref={ref} className="tabular-nums">{display}{suffix}</strong>;
}

const stats = [
  {
    value: 100, suffix: "%",
    label: "On-Time Delivery",
    icon: <><circle cx="12" cy="12" r="10" /><ellipse cx="12" cy="12" rx="4.5" ry="10" /><path d="M2 12h20" /></>,
  },
  {
    value: 24, suffix: "/7",
    label: "Team Support",
    icon: <path d="M3 13v-2a9 9 0 0 1 18 0v5a5 5 0 0 1-5 5h-4M3 11h4v6H5a2 2 0 0 1-2-2zM21 11h-4v6h4M9 21h3" />,
  },
];

export type WhyData = typeof import("@/lib/defaults").homeDefaults.why;

export default function WhyBiozest({ c, phone }: { c: WhyData; phone: string }) {
  return (
    <section aria-labelledby="why-title" className="wb-section">
      <div className="wb-inner">
        <div className="wb-content">
          <p className="wb-pill">
            <span /> {c.pill}
          </p>
          <h2 id="why-title" className="wb-title">
            {c.title} <em>{c.titleAccent}</em>
          </h2>
          <p className="wb-text">{c.text}</p>

          <Counter value={c.meterValue} suffix="%" meter label={c.meterLabel} />

          <div className="wb-stats">
            {c.stats.map((st, i) => (
              <div key={i} className="wb-stat">
                <svg aria-hidden="true" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  {stats[i % stats.length].icon}
                </svg>
                <div>
                  <Counter value={st.value} suffix={st.suffix} />
                  <span>{st.label}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="wb-actions">
            <Link href="/molecules" className="wb-btn">
              {c.button} <i aria-hidden="true">&#8599;</i>
            </Link>
            <a href={telHref(phone)} className="wb-call">
              <span className="wb-call-icon">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
                  <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1l-2.2 2.2Z" />
                </svg>
              </span>
              <span>
                <small>{c.callLabel}</small>
                <b>{localPhone(phone)}</b>
              </span>
            </a>
          </div>
        </div>

        <div className="wb-visual" aria-hidden="true">
          <div className="wb-orbit" />
          <Image src={c.image} unoptimized={externalImage(c.image)} alt="" width={1254} height={1254}
            sizes="(max-width: 960px) 90vw, 560px" />
        </div>
      </div>
    </section>
  );
}
