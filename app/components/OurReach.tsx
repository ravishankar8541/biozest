"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// Pin positions on the 1200 × 540 world artwork (same coordinates as the export map).
const pins = [
  ["India", 831, 234],
  ["Dubai", 766, 245],
  ["Italy", 638, 188],
  ["Luxembourg", 618, 161],
  ["Armenia", 735, 194],
  ["Thailand", 903, 279],
  ["Singapore", 912, 325],
  ["Papua New Guinea", 1035, 351],
  ["Peru", 375, 363],
  ["Guyana", 423, 313],
] as const;

function DotMap() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const node = canvas.current;
    const ctx = node?.getContext("2d", { willReadFrequently: true });
    if (!node || !ctx) return;
    const img = new Image(1200, 540);
    img.onload = () => {
      ctx.drawImage(img, 0, 0, 1200, 540);
      const { data } = ctx.getImageData(0, 0, 1200, 540);
      ctx.clearRect(0, 0, 1200, 540);
      const step = 9;
      for (let y = step / 2; y < 540; y += step) {
        for (let x = step / 2; x < 1200; x += step) {
          if (data[((Math.floor(y) * 1200) + Math.floor(x)) * 4 + 3] > 100) {
            ctx.fillStyle = "rgba(255, 205, 210, 0.32)";
            ctx.beginPath();
            ctx.arc(x, y, 2.4, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    };
    img.src = "/images/export-world.svg";
  }, []);

  return (
    <div className="reach-map relative w-full" style={{ aspectRatio: "1200 / 540" }}>
      <canvas ref={canvas} width={1200} height={540} className="reach-dots absolute inset-0 size-full" aria-hidden="true" />
      <svg viewBox="0 0 1200 540" className="absolute inset-0 size-full" aria-hidden="true" fill="none">
        {pins.slice(1).map(([name, x, y], i) => {
          const d = `M831 234 Q${(831 + x) / 2} ${Math.min(234, y) - 40 - Math.abs(x - 831) * 0.28} ${x} ${y}`;
          return (
            <g key={name} style={{ "--i": i } as React.CSSProperties}>
              <path d={d} pathLength="100" className="reach-arc" stroke="#ffb6bf" strokeWidth="1.4" strokeLinecap="round" />
              <path d={d} pathLength="100" className="reach-flow" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          );
        })}
      </svg>
      {pins.map(([name, x, y], i) => (
        <span key={name} title={name} className="reach-pin group absolute -translate-x-1/2 -translate-y-full"
          style={{ left: `${(x / 1200) * 100}%`, top: `${(y / 540) * 100}%`, "--i": i } as React.CSSProperties}>
          <span aria-hidden="true" className="reach-pulse" />
          <svg width="22" height="30" viewBox="0 0 22 30" aria-hidden="true" className="relative max-sm:h-[19px] max-sm:w-[14px] drop-shadow-[0_3px_6px_rgba(0,0,0,.45)] transition-transform duration-300 group-hover:-translate-y-1">
            <path d="M11 29C4 20 1 15.5 1 11a10 10 0 0 1 20 0c0 4.500-3 9-10 18Z" fill={i === 0 ? "#ffdadc" : "#e0606f"} stroke="#ffdadc" strokeWidth="1.500" />
            <circle cx="11" cy="11" r="3.800" fill={i === 0 ? "#751b26" : "#fff"} />
          </svg>
          <span className="pointer-events-none absolute bottom-full left-1/2 mb-1 -translate-x-1/2 whitespace-nowrap rounded-md bg-white px-2 py-1 text-xs font-semibold text-[#460f16] opacity-0 shadow-lg transition-opacity group-hover:opacity-100">{name}</span>
        </span>
      ))}
    </div>
  );
}

const arrow = (
  <svg aria-hidden="true" width="34" height="18" viewBox="0 0 34 18" fill="none" stroke="currentColor" strokeWidth="1.600" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 9h31M24 1l8 8-8 8" />
  </svg>
);

export type ReachData = typeof import("@/lib/defaults").homeDefaults.reach;

export default function OurReach({ c }: { c: ReachData }) {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!("IntersectionObserver" in window)) { setSeen(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setSeen(true); observer.disconnect(); }
    }, { threshold: 0.25 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} data-seen={seen} aria-labelledby="reach-title" className="reach-section relative isolate overflow-hidden text-white"
      style={{ background: "linear-gradient(120deg, #6b1523 0%, #3d0d15 45%, #1f070b 100%)" }}>
      {/* soft curved shapes, as on the reference layout */}
      <div aria-hidden="true" className="reach-float pointer-events-none absolute -top-40 right-[18%] -z-10 size-[900px] rounded-full bg-[#ad4353]/10" />
      <div aria-hidden="true" className="reach-float reach-float-b pointer-events-none absolute -bottom-72 right-[-10%] -z-10 size-[1000px] rounded-full bg-[#ad4353]/10" />

      <div className="mx-auto grid max-w-[var(--page-width)] items-center gap-12 px-5 py-16 max-sm:gap-6 max-sm:py-8 sm:px-10 lg:grid-cols-[1.25fr_auto_1fr] lg:gap-10 lg:py-24">
        <div>
          <h2 id="reach-title" style={{ "--d": "0ms" } as React.CSSProperties} className="reach-rise text-5xl font-semibold tracking-tight text-[#ffdadc] lg:text-7xl">{c.title}</h2>
          <p style={{ "--d": "120ms" } as React.CSSProperties} className="reach-rise mt-2 text-lg text-white/65 max-sm:mt-1 max-sm:text-[13px] lg:text-xl">{c.subtitle}</p>
          <div className="mt-8 max-sm:mt-4 lg:mt-12"><DotMap /></div>
        </div>

        <div aria-hidden="true" className="reach-vline relative hidden h-[75%] w-px self-center bg-white/60 lg:block">
          <span className="absolute -top-1 -left-[3px] size-[7px] rounded-full bg-white" />
          <span className="absolute -bottom-1 -left-[3px] size-[7px] rounded-full bg-white" />
        </div>

        <div className="lg:pl-6">
          <Link href="/about" style={{ "--d": "350ms" } as React.CSSProperties} className="reach-rise reach-link inline-flex items-center gap-4 text-3xl font-semibold max-sm:gap-2.5 max-sm:text-base max-sm:[&>svg]:h-[13px] max-sm:[&>svg]:w-6 text-[#ffdadc] transition-colors hover:text-white">{c.indiaTitle} {arrow}</Link>
          <p style={{ "--d": "500ms" } as React.CSSProperties} className="reach-rise mt-5 text-lg leading-8 max-sm:mt-1.5 max-sm:text-[12.5px] max-sm:leading-[1.65] text-white/75">{c.indiaText}</p>

          <div aria-hidden="true" className="reach-hline relative my-10 h-px max-sm:my-5 w-[85%] bg-white/60">
            <span className="absolute -top-[3px] -left-1 size-[7px] rounded-full bg-white" />
            <span className="absolute -top-[3px] -right-1 size-[7px] rounded-full bg-white" />
          </div>

          <Link href="/contact" style={{ "--d": "900ms" } as React.CSSProperties} className="reach-rise reach-link inline-flex items-center gap-4 text-3xl font-semibold max-sm:gap-2.5 max-sm:text-base max-sm:[&>svg]:h-[13px] max-sm:[&>svg]:w-6 text-[#ffdadc] transition-colors hover:text-white">{c.intlTitle} {arrow}</Link>
          <p style={{ "--d": "1050ms" } as React.CSSProperties} className="reach-rise mt-5 text-lg leading-8 max-sm:mt-1.5 max-sm:text-[12.5px] max-sm:leading-[1.65] text-white/75">{c.intlText}</p>
        </div>
      </div>
    </section>
  );
}
