"use client";

import { Children, useLayoutEffect, useRef, useState, type ReactNode } from "react";

export default function RangeSlider({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [first, setFirst] = useState(0);
  const cards = Children.toArray(children);
  const count = cards.length;
  const ordered = [...cards.slice(first), ...cards.slice(0, first)];

  useLayoutEffect(() => {
    const row = track.current;
    if (!row || count < 2) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let slide: Animation | undefined;
    const timer = window.setInterval(() => {
      if (document.hidden || reduced.matches || row.matches(":hover, :focus-within")) return;
      const step = row.children[1].getBoundingClientRect().left -
        row.children[0].getBoundingClientRect().left;
      slide = row.animate(
        [{ transform: "translateX(0)" }, { transform: `translateX(-${step}px)` }],
        { duration: 650, easing: "ease-in-out", fill: "forwards" },
      );
      slide.onfinish = () => setFirst(index => (index + 1) % count);
    }, 3500);
    return () => {
      window.clearInterval(timer);
      slide?.cancel();
    };
  }, [count, first]);

  return (
    <div className="min-w-0 overflow-clip py-4 -my-4">
      <div ref={track} className="group/range grid grid-flow-col auto-cols-[calc((100%-12px)/2)] gap-3 max-sm:auto-cols-[calc((100%-16px)/3)] max-sm:gap-2 sm:auto-cols-[calc((100%-36px)/4)] xl:auto-cols-[calc((100%-60px)/4)] max-sm:has-[:focus-visible]:grid-flow-row max-sm:has-[:focus-visible]:grid-cols-2 motion-reduce:grid-flow-row motion-reduce:grid-cols-2 max-sm:motion-reduce:grid-cols-3 sm:motion-reduce:grid-cols-4">
        {ordered}
        {count > 1 && (
          <div aria-hidden="true" className="flex flex-col [&>a]:grow max-sm:group-has-[:focus-visible]/range:hidden motion-reduce:hidden" inert>
            {ordered[0]}
          </div>
        )}
      </div>
    </div>
  );
}

