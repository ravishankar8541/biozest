"use client";

import { useEffect, useState } from "react";
import styles from "./ExportMap.module.css";

// Map coordinates and label endpoints on the 1200 × 540 Natural Earth artwork.
const destinations = [
  ["Peru", 375, 363, 252, 376],
  ["Ecuador", 365, 335, 220, 313],
  ["Italy", 638, 188, 535, 143],
  ["Guyana", 423, 313, 493, 278],
  ["Papua New Guinea", 1035, 351, 1170, 315],
  ["Afghanistan", 801, 214, 903, 146],
  ["Singapore", 912, 325, 1025, 288],
  ["Thailand", 903, 279, 1052, 235],
  ["Armenia", 735, 194, 695, 108],
  ["Qatar", 754, 244, 677, 352],
  ["Kuwait", 744, 230, 616, 262],
  ["Luxembourg", 618, 161, 470, 202],
  ["Iran", 759, 218, 869, 259],
  ["Dubai", 766, 245, 839, 359],
] as const;

function ExportMap({ selected, select, playing }: {
  selected: number;
  select: (index: number) => void;
  playing: boolean;
}) {
  const [destination, x, y] = destinations[selected];
  const lift = Math.min(280, 50 + Math.abs(x - 831) * 0.55);
  const route = `M831 234 Q${(831+x)/2} ${Math.min(234,y)-lift} ${x} ${y}`;
  return (
    <div className={styles.panel}>
      <div className={styles.toolbar}>
        <div>
          <small>Illustrative export route</small>
          <strong>New Delhi <span>→</span> {destination}</strong>
        </div>
      </div>
      <svg viewBox="0 0 1200 540" className={styles.map} aria-hidden="true">
        <image href="/images/export-world.svg" width="1200" height="540" />
        <g key={destination} fill="none" strokeLinecap="round">
          <path d={route} stroke="#fffaf2" strokeWidth="5" opacity=".85" />
          <path d={route} stroke="#71162b" strokeWidth="2.4" />
          {playing && <path d={route} pathLength="100" stroke="#ffc675" strokeWidth="4"
            strokeDasharray="6 100" className={styles.flight} />}
        </g>
        {destinations.map(([name,px,py,end,line],i) => (
          <g key={name} onClick={() => select(i)} className={styles.point}>
            <title>{name}</title>
            <g className={styles.label}>
              <path d={`M${px} ${py} L${(px+end)/2} ${line} H${end}`} fill="none" stroke="#56101c" />
              <text x={end} y={line-6} textAnchor={end<px ? "start" : "end"}
                fill={selected===i ? "#a11d37" : "#40101a"} stroke="#fffaf7"
                strokeWidth="4" paintOrder="stroke" fontSize="14" fontWeight="600">{name}</text>
            </g>
            <circle cx={px} cy={py} r="9" fill="transparent" />
            {selected === i && <circle cx={px} cy={py} r="11" fill="#ffce87" stroke="#fff" />}
            <circle cx={px} cy={py} r="4.8" fill="#560e20" stroke="white" strokeWidth="2" />
          </g>
        ))}
        <g transform="translate(831 234)">
          {playing && <circle className={styles.pulse} r="9" fill="none" stroke="#741829" strokeWidth="2" />}
          <circle r="8" fill="#591324" stroke="white" strokeWidth="2" />
          <circle r="4" fill="#ffce87" />
          <text className={styles.label} x="12" y="-12" fill="#481121" stroke="white"
            strokeWidth="4" paintOrder="stroke" fontWeight="700" fontSize="14">New Delhi</text>
        </g>
      </svg>
    </div>
  );
}

export default function GlobalReach() {
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setSelected((selected + 1) % destinations.length), 4600);
    return () => window.clearTimeout(timer);
  }, [playing, selected]);

  function select(index: number) {
    setSelected(index);

  }
  return (
    <section aria-label="Global export destinations" className={styles.reach}>
      <div className="mx-auto max-w-[var(--page-width)] overflow-hidden rounded-3xl shadow-2xl">
        <ExportMap selected={selected} select={select} playing={playing} />
      </div>
    </section>
  );
}
