import type { ReactNode } from "react";

const icons = [
  ["#965109", "#fff3d6", "M3 3h9l9 9-9 9-9-9z M7 7h1v1H7z"],
  ["#264ea4", "#e9f1ff", "M5 19a5 5 0 0 1 0-7l7-7a5 5 0 0 1 7 7l-7 7a5 5 0 0 1-7 0z M8 9l7 7"],
  ["#146245", "#e3f7ee", "M3 8l3-5h12l3 5v13H3z M3 8h18M12 3v9"],
  ["#902437", "#ffe9ed", "M3 21V4h4v9l7-5v5l7-5v13z M7 17h1m4 0h1m4 0h1"],
  ["#945022", "#ffefe4", "M6 7l6-4 6 4v10l-6 4-6-4z M6 7l6 5 6-5M12 12v9"],
  ["#663994", "#f4eaff", "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"],
];

export default function ProductFacts({ facts }: { facts: [string, ReactNode][] }) {
  return (
    <dl className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4">
      {facts.map(([label, value], index) => {
        const [color, backgroundColor, path] = icons[index];
        return (
          <div key={label} className="rounded-2xl border border-line p-3 text-center sm:p-5">
            <dt className="font-semibold">
              <span className="mx-auto mb-3 grid size-14 place-items-center rounded-full" style={{ color, backgroundColor }}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={path} /></svg>
              </span>
              {label}
            </dt>
            <dd className="mt-2 text-sm leading-6 wrap-anywhere text-muted sm:text-base">{value || "On enquiry"}</dd>
          </div>
        );
      })}
    </dl>
  );
}
