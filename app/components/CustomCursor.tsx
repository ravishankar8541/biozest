"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    // Mouse users only: nothing to follow on touch screens.
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    let frame = 0;
    let last = 0;
    let shown = false;

    function tick(now: number) {
      // exponential ease-out, same speed on any refresh rate
      const k = still ? 1 : 1 - Math.exp(-Math.min(now - last, 64) / 100);
      last = now;
      pos.x += (target.x - pos.x) * k;
      pos.y += (target.y - pos.y) * k;
      el!.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      const moving = Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) > 0.1;
      frame = moving ? requestAnimationFrame(tick) : 0;
    }
    function move(e: PointerEvent) {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!shown) {
        shown = true;
        Object.assign(pos, target);
        el!.dataset.visible = "";
      }
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    function over(e: PointerEvent) {
      const node = e.target as Element;
      el!.dataset.state = node.closest("a, button, input, textarea, select, label, summary")
        ? "link"
        : node.closest("h1, h2") ? "big" : "";
    }
    const down = () => { el!.dataset.down = ""; };
    const up = () => { delete el!.dataset.down; };
    const leave = () => {
      shown = false;
      delete el!.dataset.visible;
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, []);

  return <div ref={ref} className="site-cursor" aria-hidden="true" />;
}
