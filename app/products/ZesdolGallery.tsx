"use client";

import { useId, useRef, useState } from "react";

import PackClarity from "./PackClarity";
import styles from "./PackPhoto.module.css";

const views = ["Zesdol Gel with box", "Zesdol Gel tube only"];

function Photo({ index }: { index: number }) {
  const id = useId();
  return (
    <svg viewBox={index === 0 ? "15 70 630 780" : "80 75 490 625"} className={styles.studio} aria-hidden="true">
      <defs>
        <clipPath id={id}>
          <path d="M243 102 L404 100 L403 128 Q397 142 396 164 L378 494 L374 596 Q373 618 369 626 L369 667 Q330 675 290 669 L289 627 Q285 619 284 598 L248 143 L243 128 Z" />
          {index === 0 && <path d="M43 693 L78 652 L565 644 L617 691 L611 811 L54 816 Z" />}
        </clipPath>
      </defs>
      <g className={styles.pack}>
        <PackClarity>
          <image href="/zesdol-pack.jpg" width="751" height="1000" clipPath={"url(#" + id + ")"} />
        </PackClarity>
      </g>
    </svg>
  );
}

export default function ZesdolGallery() {
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <div className="mx-auto w-full max-w-[374px] p-4">
      <button type="button" aria-label={"Enlarge " + views[selected]} onClick={() => dialog.current?.showModal()}
        className="block aspect-square w-full cursor-zoom-in overflow-hidden rounded-xl">
        <Photo index={selected} />
      </button>
      <div role="group" aria-label="Product photos" className="mt-3 flex justify-center gap-3">
        {views.map((name, index) => (
          <button key={name} type="button" aria-label={name} title={name} aria-pressed={selected === index}
            onClick={() => setSelected(index)}
            className="size-[76px] cursor-pointer overflow-hidden rounded-xl border-2 border-line p-0.5 transition-colors hover:border-berry aria-pressed:border-brand">
            <Photo index={index} />
          </button>
        ))}
      </div>
      <dialog ref={dialog} aria-label={views[selected]} className="fixed inset-0 m-auto aspect-square w-[min(94vw,88dvh)] rounded-2xl backdrop:bg-black/70">
        <Photo index={selected} />
        <a href="/zesdol-pack.jpg" target="_blank" rel="noopener noreferrer" className="absolute top-3 left-3 rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand shadow-sm">Original photo ?</a>
        <button type="button" aria-label="Close photo" onClick={() => dialog.current?.close()}
          className="absolute top-3 right-3 size-10 cursor-pointer rounded-full bg-white text-2xl text-wine">×</button>
      </dialog>
    </div>
  );
}
