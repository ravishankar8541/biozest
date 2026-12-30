"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import { categories, type Photo } from "@/lib/gallery";

const groups = ["All photos", ...categories] as const;
type Group = typeof groups[number];

function photoProps({image, category: group}: Photo) {
  return {
    src: image,
    style: {
      filter: group === "Office" || group === "Storage"
        ? "brightness(1.07) contrast(1.05) saturate(1.04)"
        : "contrast(1.05) saturate(1.03)",
    },
  };
}

export default function Gallery({photos}: {photos: Photo[]}) {
  const [group, setGroup] = useState<Group>("All photos");
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef(0);
  const visible = photos.filter(p => group === "All photos" || group === p.category);
  const move = (step: number) => setIndex(i => (i + step + visible.length) % visible.length);

  return (
    <>
      {/* one row on every screen, as on desktop; on phones the count sits under the name */}
      <div role="group" aria-label="Filter photos by category"
        className="mx-auto mb-8 flex max-w-[960px] gap-0.5 rounded-full border border-rose-950/10 bg-white p-1 shadow-lg shadow-rose-950/10 min-[760px]:grid min-[760px]:grid-cols-5 min-[760px]:gap-2 min-[760px]:p-2">
        {groups.filter(g => g === "All photos" || photos.some(p => p.category === g)).map(g => (
          <button key={g} aria-pressed={group === g}
            onClick={() => { setGroup(g); setIndex(0); }}
            className="group flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-1 text-sm font-semibold whitespace-nowrap text-wine transition-colors select-none hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand aria-pressed:bg-wine aria-pressed:text-white aria-pressed:shadow-md max-[759px]:flex-auto max-[759px]:flex-col max-[759px]:gap-0.5 max-[759px]:py-1.5 max-[759px]:text-[clamp(10px,2.9vw,13px)] max-[759px]:leading-tight lg:min-h-14 lg:gap-3 lg:text-base">
            {g}
            <span className="rounded-full bg-rose-950/5 px-2 py-1 text-xs leading-4 tabular-nums group-aria-pressed:bg-white/20 max-[759px]:py-0 max-[759px]:text-[10px]">
              {g === "All photos" ? photos.length : photos.filter(photo => photo.category === g).length}
            </span>
          </button>
        ))}
      </div>
      <div className="gap-5 sm:columns-2 lg:columns-3">
        {visible.map((photo, i) => (
          <button key={photo.image + i} onClick={() => { setIndex(i); dialog.current?.showModal(); }}
            className="group mb-5 block w-full cursor-zoom-in break-inside-avoid overflow-hidden rounded-2xl bg-white text-left shadow-sm">
            <div className="relative overflow-hidden bg-stone-100">
              <Image {...photoProps(photo)} alt="" width={960} height={720} sizes="(max-width: 639px) 95vw, (max-width: 1023px) 48vw, (max-width: 1720px) 32vw, 536px"
                className="h-auto w-full object-contain motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
            </div>
            <span className="block px-5 pt-4 text-xs font-semibold tracking-widest text-brand uppercase">{photo.category}</span>
            <span className="block px-5 pt-1 pb-5 font-semibold">{photo.title}</span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} aria-label="Photo viewer"
        className="fixed inset-0 m-auto w-[96vw] max-w-6xl rounded-xl bg-neutral-950 text-white backdrop:bg-black/85"
        onKeyDown={e => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
        onTouchStart={e => { start.current = e.touches[0].clientX; }}
        onTouchEnd={e => {
          const dx = e.changedTouches[0].clientX - start.current;
          if (Math.abs(dx) > 60) move(dx < 0 ? 1 : -1);
        }}>
        <button aria-label="Close" className="absolute top-2 right-2 z-10 size-11 cursor-pointer rounded-full bg-black/70 text-2xl"
          onClick={() => dialog.current?.close()}>&times;</button>
        <div className="relative h-[72dvh]">
          <Image key={visible[index].image} {...photoProps(visible[index])} alt={visible[index].title} fill sizes="96vw" className="object-contain" />
        </div>
        <div className="flex items-center justify-between p-3 text-center">
          <button className="size-11 shrink-0 cursor-pointer rounded-full bg-white/15 text-xl" aria-label="Previous photo" onClick={() => move(-1)}>&larr;</button>
          <p aria-live="polite">{visible[index].title}<span className="block text-xs text-stone-300">{index + 1} / {visible.length}</span></p>
          <button className="size-11 shrink-0 cursor-pointer rounded-full bg-white/15 text-xl" aria-label="Next photo" onClick={() => move(1)}>&rarr;</button>
        </div>
      </dialog>
    </>
  );
}

