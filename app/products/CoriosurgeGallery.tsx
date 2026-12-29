"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import styles from "./PackPhoto.module.css";

export type PackView = { src: string; label: string; tilted?: boolean };

export default function CoriosurgeGallery({ views, simulateAngle = true }: { views: PackView[]; simulateAngle?: boolean }) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const photos = views.length === 1 && simulateAngle
    ? [views[0], { ...views[0], tilted: true, label: views[0].label + " (simulated angled view)" }]
    : views;
  const selected = photos[index];
  const strip = useRef<HTMLDivElement>(null);
  const go = (i: number) => {
    setIndex(i);
    const el = strip.current?.children[i] as HTMLElement | undefined;
    if (el && strip.current) strip.current.scrollTo({ left: el.offsetLeft - strip.current.offsetLeft - 4, behavior: "smooth" });
  };
  const enlarge = () => dialog.current?.showModal();
  return (
    <div className="mx-auto w-full min-w-0 rounded-3xl bg-white p-2 shadow-2xl">
      <button type="button" onClick={enlarge} aria-label={"Enlarge " + selected.label}
        className={styles.studio + " cursor-zoom-in !flex !h-auto aspect-square w-full items-center justify-center !rounded-2xl !p-[4%]"}>
        <Image unoptimized data-tilted={selected.tilted} src={selected.src} alt={selected.label} width={1200} height={1000}
          className={styles.pack + " block size-full object-contain"} />
      </button>
      {photos.length > 1 && (
        <div className="mt-3 flex items-center gap-1.5">
          <button type="button" aria-label="Previous photo" disabled={index === 0} onClick={() => go(index - 1)}
            className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full border border-line bg-white text-lg leading-none text-wine shadow-sm hover:border-brand disabled:cursor-default disabled:opacity-30">‹</button>
          <div ref={strip} className="flex min-w-0 flex-1 gap-2 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {photos.map((v, i) => (
              <button key={v.label + i} type="button" aria-pressed={i === index}
                aria-label={v.label}
                onClick={() => i === index ? enlarge() : go(i)}
                className="relative aspect-square w-[calc((100%-1.5rem)/4)] shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 border-line hover:border-berry aria-pressed:border-brand">
                <span className={styles.studio + " !flex items-center justify-center !p-[6%]"}>
                  <Image width={160} height={160} data-tilted={v.tilted} src={v.src} alt="" className={styles.pack + " size-full object-contain"} />
                </span>
              </button>
            ))}
          </div>
          <button type="button" aria-label="Next photo" disabled={index === photos.length - 1} onClick={() => go(index + 1)}
            className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full border border-line bg-white text-lg leading-none text-wine shadow-sm hover:border-brand disabled:cursor-default disabled:opacity-30">›</button>
        </div>
      )}
      <dialog ref={dialog} aria-label={selected.label}
        className="fixed inset-0 m-auto max-h-[92dvh] max-w-[94vw] rounded-xl bg-white p-3 backdrop:bg-black/70">
        <Image unoptimized data-tilted={selected.tilted} src={selected.src} alt={selected.label} width={1920} height={1920}
          className={styles.zoom + " h-auto max-h-[85dvh] w-auto max-w-full object-contain"} />
        <button type="button" aria-label="Close photo" onClick={() => dialog.current?.close()}
          className="absolute top-3 right-3 size-10 cursor-pointer rounded-full bg-white text-2xl text-wine shadow">×</button>
      </dialog>
    </div>
  );
}

