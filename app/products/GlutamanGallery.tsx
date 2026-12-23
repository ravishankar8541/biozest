"use client";

import PackPhoto from "./PackPhoto";
import { useRef, useState } from "react";

const views = [
  "Glutaman 600 mg cartons and open pack",
  "Glutaman kit with carton and ampoules",
  "Glutaman carton beside the open tray",
  "Glutaman vial and ampoules",
  "Glutaman pack and side panel",
  "Glutaman carton and tray, side view",
  "Glutaman packaging and batch details",
  "G-TAT 600 mg · Different brand in the source gallery",
];
const files = [1, 2, 4, 5, 6, 7, 8, 3];

export default function GlutamanGallery() {
  const [index, setIndex] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const pageSize = 4;
  const start = Math.floor(index / pageSize) * pageSize;
  const step = (direction: number) => setIndex((start + direction * pageSize + files.length) % files.length);
  return (
    <div className="mx-auto w-full min-w-0 max-w-[374px] p-4">
      <button type="button" onClick={() => modal.current?.showModal()} aria-label={"Enlarge " + views[index]}
        className="relative block aspect-square w-full cursor-zoom-in overflow-hidden rounded-2xl bg-white">
        <PackPhoto file={files[index]} />
      </button>
      <div className="my-3 flex items-center justify-between gap-2 text-sm">
        <button type="button" aria-label="Previous 4 photos" onClick={() => step(-1)} className="size-9 shrink-0 cursor-pointer rounded-full border border-line hover:bg-tint">←</button>
        <span aria-live="polite" className="sr-only">{index + 1}/{files.length} · {views[index]}</span>
        <button type="button" aria-label="Next 4 photos" onClick={() => step(1)} className="size-9 shrink-0 cursor-pointer rounded-full border border-line hover:bg-tint">→</button>
      </div>
      <div className="mx-auto grid max-w-sm grid-cols-4 gap-3">
        {views.slice(start, start + pageSize).map((label, offset) => {
          const i = start + offset;
          return (
          <button key={label} type="button" aria-pressed={i === index} aria-label={label} onClick={() => setIndex(i)}
            className="relative aspect-square cursor-pointer overflow-hidden rounded-lg border-2 border-line hover:border-berry aria-pressed:border-brand">
            <PackPhoto file={files[i]} />
          </button>
          );
        })}
      </div>
      <dialog ref={modal} aria-label={views[index]} className="fixed inset-0 m-auto w-[min(94vw,1000px)] rounded-2xl bg-white p-3 backdrop:bg-black/75">
        <div className="mb-2 flex items-center justify-between gap-3 text-sm">
          <span>{views[index]}</span>
          <a href={"/glutathione/" + files[index] + ".jpg"} target="_blank" rel="noopener noreferrer" className="ml-auto shrink-0 font-semibold text-brand underline">Original photo ?</a>
          <button type="button" aria-label="Close photo" onClick={() => modal.current?.close()} className="size-10 shrink-0 cursor-pointer rounded-full bg-tint text-2xl">×</button>
        </div>
        <div className="relative h-[78dvh]"><PackPhoto file={files[index]} /></div>
      </dialog>
    </div>
  );
}
