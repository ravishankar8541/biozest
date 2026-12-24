"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import styles from "./PackPhoto.module.css";

export type PackView = { src: string; label: string; tilted?: boolean };

export default function CoriosurgeGallery({ views }: { views: PackView[] }) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const photos = views.length === 1
    ? [views[0], { ...views[0], tilted: true, label: views[0].label + " (simulated angled view)" }]
    : views;
  const selected = photos[index];
  const enlarge = () => dialog.current?.showModal();
  return (
    <div className="mx-auto w-full min-w-0 max-w-[374px] p-4">
      <button type="button" onClick={enlarge} aria-label={"Enlarge " + selected.label}
        className={styles.studio + " cursor-zoom-in !flex aspect-square w-full items-center justify-center !rounded-2xl !p-[4%]"}>
        <Image unoptimized data-tilted={selected.tilted} src={selected.src} alt={selected.label} width={1200} height={1000}
          className={styles.pack + " block h-auto max-h-full w-full object-contain"} />
      </button>
      <div className="mx-auto mt-3 grid max-w-sm grid-cols-4 gap-3">
        {photos.map((v, i) => (
          <button key={v.label} type="button" aria-pressed={i === index}
            aria-label={v.label}
            onClick={() => i === index ? enlarge() : setIndex(i)}
            className="relative aspect-square cursor-pointer overflow-hidden rounded-lg border-2 border-line hover:border-berry aria-pressed:border-brand">
            <span className={styles.studio + " !flex items-center justify-center !p-[6%]"}>
              <Image width={160} height={160} data-tilted={v.tilted} src={v.src} alt="" className={styles.pack + " size-full object-contain"} />
            </span>
          </button>
        ))}
      </div>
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
