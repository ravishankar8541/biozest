"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Premium cursor: a precise dot that tracks the pointer exactly, plus a fine
 * ring that trails it with smooth easing. The ring grows and tints over
 * interactive elements, inverts over headings and pinches on press.
 */
export default function CustomCursor() {
  // Home page only: the cursor effect is unmounted on every other route.
  const pathname = usePathname();
  return pathname === "/" ? <CursorEffect /> : null;
}

function CursorEffect() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    const dot = dotRef.current;
    // Mouse users only: nothing to follow on touch screens.
    if (!ring || !dot || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    let frame = 0;
    let last = 0;
    let shown = false;

    function tick(now: number) {
      // exponential ease-out, same speed on any refresh rate
      const k = still ? 1 : 1 - Math.exp(-Math.min(now - last, 64) / 120);
      last = now;
      pos.x += (target.x - pos.x) * k;
      pos.y += (target.y - pos.y) * k;
      ring!.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      const moving = Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) > 0.1;
      frame = moving ? requestAnimationFrame(tick) : 0;
    }
    function move(e: PointerEvent) {
      target.x = e.clientX;
      target.y = e.clientY;
      // the dot is never delayed, so aiming stays precise
      dot!.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
      if (!shown) {
        shown = true;
        Object.assign(pos, target);
        ring!.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
        ring!.dataset.visible = "";
        dot!.dataset.visible = "";
      }
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    function setState(state: string) {
      ring!.dataset.state = state;
      dot!.dataset.state = state;
    }
    function over(e: PointerEvent) {
      const node = e.target as Element;
      setState(
        node.closest(".main-header, .site-footer, #contact, form")
          ? "off"
          : node.closest("a, button, input, textarea, select, label, summary, [role='button']")
          ? "link"
          : node.closest("h1, h2") ? "big" : ""
      );
    }
    const down = () => { ring!.dataset.down = ""; dot!.dataset.down = ""; };
    const up = () => { delete ring!.dataset.down; delete dot!.dataset.down; };
    const leave = () => {
      shown = false;
      delete ring!.dataset.visible;
      delete dot!.dataset.visible;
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

  return (
    <>
      <div ref={ringRef} className="site-cursor" aria-hidden="true" />
      <div ref={dotRef} className="site-cursor-dot" aria-hidden="true" />
    </>
  );
}
