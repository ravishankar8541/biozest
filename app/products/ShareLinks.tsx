"use client";

const targets = [
  ["Facebook", "https://www.facebook.com/sharer/sharer.php?u="],
  ["X", "https://twitter.com/intent/tweet?url="],
  ["LinkedIn", "https://www.linkedin.com/sharing/share-offsite/?url="],
  ["WhatsApp", "https://wa.me/?text="],
] as const;

export default function ShareLinks({ name }: { name: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <span className="font-semibold">Share:</span>
      {targets.map(([label, base]) => (
        <button key={label} type="button" aria-label={`Share ${name} on ${label}`}
          onClick={() => window.open(base + encodeURIComponent(location.href), "_blank", "noopener,noreferrer")}
          className="cursor-pointer rounded-full border border-line px-3 py-1.5 hover:border-brand">{label}</button>
      ))}
    </div>
  );
}
