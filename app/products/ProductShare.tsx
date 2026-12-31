"use client";

import { useState } from "react";

export default function ProductShare({ name, path, title }: { name: string; path: string; title: string }) {
  const [message, setMessage] = useState("");
  const url = () => new URL(path, window.location.origin).href;
  const networks = [
    ["Facebook", "M14 23V13h3.4l.5-4H14V6.5C14 5.35 14.32 4.5 16 4.5h2.1V1.1C17.7 1.05 16.5 1 15 1c-3.15 0-5.3 1.92-5.3 5.45V9H6.2v4h3.5v10z", "#1877F2", "https://www.facebook.com/sharer/sharer.php?u="],
    ["X", "M18.901 1.153h3.68l-8.04 9.19L24 22.847h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932zM17.61 20.644h2.039L6.486 3.24H4.298z", "#000000", "https://twitter.com/intent/tweet?url="],
    ["LinkedIn", "M5.34 7.43a2.4 2.4 0 1 1 0-4.8 2.4 2.4 0 0 1 0 4.8zM3.27 9.1h4.14V22H3.27zM10 9.1h3.97v1.76h.06c.55-1.04 1.9-2.14 3.92-2.14 4.19 0 4.96 2.75 4.96 6.34V22h-4.13v-6.15c0-1.47-.03-3.36-2.06-3.36-2.05 0-2.37 1.6-2.37 3.25V22H10z", "#0A66C2", "https://www.linkedin.com/sharing/share-offsite/?url="],
    ["WhatsApp", "M12 0a11.9 11.9 0 0 0-10.3 17.85L0 24l6.3-1.65A11.9 11.9 0 1 0 12 0zm0 2a9.9 9.9 0 1 1-5.4 18.2l-3.74.98 1-3.65A9.9 9.9 0 0 1 12 2zm5.47 12.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.18.2-.35.22-.65.07-1.75-.87-2.9-1.56-4.05-3.54-.31-.53.31-.49.88-1.63.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.09 4.49 1.89.82 2.63.89 3.58.75.58-.09 1.76-.72 2.01-1.42.25-.69.25-1.29.18-1.41-.08-.13-.28-.2-.6-.35z", "#128C56", "https://wa.me/?text=" + encodeURIComponent(name + " ")],
  ];
  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-3 border-t border-line pt-5 text-sm">
      <strong>{title}</strong>
      {networks.map(([label, mark, color, prefix]) => (
        <button type="button" key={label} title={label} aria-label={"Share on " + label}
          className="grid size-10 cursor-pointer place-items-center rounded-full text-white hover:brightness-110"
          style={{ backgroundColor: color }}
          onClick={() => window.open(prefix + encodeURIComponent(url()), "_blank", "noopener,noreferrer")}>
          <svg aria-hidden="true" width={label === "X" ? 18 : 22} height={label === "X" ? 18 : 22} viewBox="0 0 24 24" fill="currentColor">
            <path d={mark} fillRule="evenodd" />
          </svg>
        </button>
      ))}
      <button type="button" className="cursor-pointer rounded-full border border-line px-4 py-2 font-semibold hover:border-brand"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url());
            setMessage("Link copied");
          } catch { setMessage(url()); }
        }}>Copy link</button>
      <span role="status" className="break-all">{message}</span>
    </div>
  );
}
