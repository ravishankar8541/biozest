"use client";

import { useState } from "react";
import styles from "./PackPhoto.module.css";

export type PackView = { src: string; label: string };

export default function CoriosurgeGallery({ views }: { views: PackView[] }) {
  const [index, setIndex] = useState(0);
  return (
    <div className="mx-auto w-full min-w-0 max-w-[374px] p-4">
      <div className={styles.studio + " !flex aspect-square w-full items-center justify-center !rounded-2xl !p-[4%]"}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={views[index].src} alt={views[index].label} width={1200} height={1000}
          className={styles.pack + " block h-auto max-h-full w-full object-contain"} />
      </div>
      {views.length > 1 && <div className="mx-auto mt-3 grid max-w-sm grid-cols-4 gap-3">
        {views.map((v, i) => (
          <button key={v.src} type="button" aria-pressed={i === index} aria-label={v.label} onClick={() => setIndex(i)}
            className="relative aspect-square cursor-pointer overflow-hidden rounded-lg border-2 border-line hover:border-berry aria-pressed:border-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <span className={styles.studio + " !flex items-center justify-center !p-[6%]"}>
              <img src={v.src} alt="" className={styles.pack + " size-full object-contain"} />
            </span>
          </button>
        ))}
      </div>}
    </div>
  );
}
