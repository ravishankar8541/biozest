"use client";

import { useEffect, useRef } from "react";

const highlightStyles = [
  {
    motion: "scale(1.2)",
    icon: "M12 2 3.5 5.5V11Q3.5 18 12 22Q20.5 18 20.5 11V5.5Z M8 11.5l3 3 5-5",
  },
  {
    motion: "rotate(-16deg)",
    icon: "M9 3h6M10 3v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10M11 18h.1M13 12h.1",
  },
  {
    motion: "translateY(-4px) scale(1.08)",
    icon: "M8.5 7a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0M6 20v-2a6 5 0 0 1 12 0v2z M6 5a3 3 0 0 0 0 6M18 5a3 3 0 0 1 0 6M5 13q-4 0-4 5h2M19 13q4 0 4 5h-2",
  },
  {
    motion: "rotate(14deg) translateY(-3px)",
    icon: "M6 17C1 7 11 3 21 2c0 10-4 20-15 15ZM3 22Q6 14 15 8",
  },
  {
    motion: "translateX(6px)",
    icon: "M4 17H2V5h12v12H8M14 9h5l3 4v4h-2M14 17h2M4 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0M16 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0",
  },
];

function animateIcon(item: Element, motion: string, delay = 0) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const icon = item.querySelector("svg");
  if (!icon || icon.getAnimations().length) return;
  icon.animate(
    [{ transform: "none" }, { transform: motion }, { transform: "none" }],
    { duration: 650, delay, easing: "ease-in-out" },
  );
}

export default function HealthcareHighlights({ items }: { items: { title: string; description: string }[] }) {
  const highlights = items.map((item, i) => ({ ...item, ...highlightStyles[i % highlightStyles.length] }));
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!list.current || !("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver((entries) => {
      entries.filter(entry => entry.isIntersecting).forEach(({ target }, index) => {
        observer.unobserve(target);
        const delay = index * 105;
        target.animate(
          [{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }],
          { duration: 550, delay, fill: "backwards", easing: "cubic-bezier(.2,.7,.2,1)" },
        );
        animateIcon(target, target.getAttribute("data-motion") ?? "none", delay + 220);
      });
    }, { threshold: 0.15 });
    Array.from(list.current.children).forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-label="Our commitments" className="mx-[var(--frame-gap)] bg-[#fff8f7] px-4 py-9 max-md:px-1 max-md:py-5">
      {/* one row (up to five wide) on every screen; phones only get smaller icons and text */}
      <ul ref={list} style={{ gridTemplateColumns: `repeat(${Math.min(items.length, 5)}, minmax(0, 1fr))` }}
        className="mx-auto grid max-w-[var(--page-width)] gap-y-6 divide-x divide-[#751b2621]">
        {highlights.map(({ title, description, icon, motion }, i) => (
          <li key={i} data-motion={motion}
            onPointerEnter={event => animateIcon(event.currentTarget, motion)}
            className="group flex min-w-0 flex-col items-center justify-start gap-4 px-2 text-center max-md:gap-2 max-md:px-0.5">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#f7e6e6] text-[#751b26] motion-safe:transition-colors duration-300 group-hover:bg-[#751b26] group-hover:text-white max-md:size-10 lg:size-16">
              <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="max-md:size-5">
                <path d={icon} />
              </svg>
            </span>
            <div>
              <h2 className="mx-auto max-w-[9em] font-semibold leading-tight text-[#460f16] max-md:text-[clamp(8px,2.5vw,14px)] lg:text-lg">{title}</h2>
              <p className="mx-auto mt-2 max-w-[12em] text-sm leading-relaxed text-[#685455] max-md:mt-1 max-md:text-[clamp(7.5px,2.3vw,12px)] max-md:leading-snug">{description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
