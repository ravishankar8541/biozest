"use client";

import { useEffect, useState } from "react";

export type Certificate = {
  slug: string;
  title: string;
  authority: string;
  idLabel: string;
  idValue: string;
  note: string;
  image: string;
};

export default function CertificateGallery({ items }: { items: Certificate[] }) {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") setActive((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft") setActive((i) => (i === null ? i : (i - 1 + items.length) % items.length));
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [active, items.length]);

  const current = active === null ? null : items[active];

  return (
    <>
      <ul className="grid gap-9 md:grid-cols-2">
        {items.map((c, i) => (
          <li
            key={c.slug}
            className="group relative flex flex-col overflow-hidden rounded-[28px] border border-[#e9d9c4] bg-gradient-to-b from-white to-[#fdf8f3] p-3 shadow-[0_2px_0_#fff_inset,0_18px_50px_#4509181a] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_2px_0_#fff_inset,0_30px_70px_#45091830]"
          >
            <span aria-hidden className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#c9a46a] to-transparent" />
            <button
              type="button"
              onClick={() => setActive(i)}
              className="relative block aspect-[3/2] w-full overflow-hidden rounded-[20px] bg-[#f3ebe1] ring-1 ring-[#e9d9c4] [box-shadow:inset_0_0_40px_#7a5a2a14]"
              aria-label={`View ${c.title} certificate`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.image}
                alt={`${c.title} certificate of BioZest Healthcare Pvt. Ltd.`}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <span className="absolute left-4 top-4 flex h-9 min-w-9 items-center justify-center rounded-full bg-[#35080bd9] px-2 text-xs font-semibold tracking-widest text-[#f3dcae] backdrop-blur">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1f7a4d] shadow-sm backdrop-blur">
                <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="currentColor" aria-hidden><path d="M10 1.7l2.2 1.5 2.7-.2 1.1 2.4 2.3 1.4-.6 2.6.9 2.5-1.9 2-.4 2.7-2.6.7-1.8 2-2.5-1-2.5 1-1.8-2-2.6-.7-.4-2.7-1.9-2 .9-2.5-.6-2.6 2.3-1.4 1.1-2.4 2.7.2L10 1.7zm-1 11.4l4.8-4.8-1.1-1.1L9 10.9 7.3 9.2l-1.1 1.1L9 13.1z"/></svg>
                Verified
              </span>
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#35080bd9] to-transparent px-5 pb-5 pt-16 text-left text-sm font-medium tracking-wide text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                View full certificate →
              </span>
            </button>
            <div className="flex flex-1 flex-col px-5 pb-4 pt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#a8803f]">{c.authority}</p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-wine">{c.title}</h2>
              <div className="my-5 h-px bg-gradient-to-r from-[#e3cfae] via-[#efe3cf] to-transparent" />
              <dl className="space-y-2 text-sm">
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">{c.idLabel}</dt>
                  <dd className="break-all font-mono text-[15px] font-semibold tracking-wide text-wine">{c.idValue}</dd>
                </div>
                <div className="text-muted">{c.note}</div>
              </dl>
            </div>
          </li>
        ))}
      </ul>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          className="fixed inset-0 z-[900] flex flex-col bg-[#1c0406e6] backdrop-blur-sm"
          onClick={() => setActive(null)}
        >
          <div className="flex items-center justify-between gap-4 px-5 py-4 text-white" onClick={(e) => e.stopPropagation()}>
            <p className="truncate text-sm font-medium sm:text-base">
              {current.title} <span className="opacity-60">· {(active ?? 0) + 1}/{items.length}</span>
            </p>
            <button type="button" onClick={() => setActive(null)} aria-label="Close" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-xl hover:bg-white/15">
              ×
            </button>
          </div>
          <div className="flex min-h-0 flex-1 items-center justify-center px-4 pb-3 sm:px-20">
            <button
              type="button"
              aria-label="Previous certificate"
              onClick={(e) => { e.stopPropagation(); setActive((i) => ((i ?? 0) - 1 + items.length) % items.length); }}
              className="fixed left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/30 text-2xl text-white hover:bg-white/20 sm:left-5"
            >
              ‹
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current.image}
              alt={`${current.title} certificate`}
              onClick={(e) => e.stopPropagation()}
              className="aspect-[707/1000] h-[89vh] max-w-full rounded-md bg-white object-contain shadow-2xl sm:[transform:scaleX(1.15)]"
            />
            <button
              type="button"
              aria-label="Next certificate"
              onClick={(e) => { e.stopPropagation(); setActive((i) => ((i ?? 0) + 1) % items.length); }}
              className="fixed right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/30 text-2xl text-white hover:bg-white/20 sm:right-5"
            >
              ›
            </button>
          </div>
        </div>
      )}
    </>
  );
}
