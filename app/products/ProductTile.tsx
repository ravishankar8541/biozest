import Link from "next/link";
import styles from "./PackPhoto.module.css";

type Props = {
  category: string;
  product: { slug: string; name: string; image: string; specs: string[][]; availability?: string };
  badges?: string[];
  eyebrow?: string; // small line above the name; the manufacturer when not given
};

export const spec = (specs: string[][], label: RegExp) => specs.find(([l]) => label.test(l))?.[1];
export const quoteHref = (name: string) => "https://wa.me/919999501258?text=" +
  encodeURIComponent(`Hello BioZest, please share the current price, pack details, batch expiry and availability for ${name}.`);

export default function ProductTile({ category, product: p, badges, eyebrow }: Props) {
  const href = `/products/${category}/${p.slug}`;
  const top = eyebrow ?? spec(p.specs, /manufactur|marketed|company/i);
  const price = spec(p.specs, /price|mrp/i);
  const out = p.availability === "out";
  const facts = [
    ["Strength", spec(p.specs, /^strength$/i)],
    ["Composition", spec(p.specs, /composition/i)],
    ["Pack", spec(p.specs, /^pack(aging)?( size)?$/i)],
  ].filter(f => f[1]);

  return (
    <li className="group flex w-full max-w-[390px] flex-col rounded-[26px] border border-[#35080b12] bg-white p-3 text-wine shadow-[0_1px_2px_#35080b14,0_12px_24px_-8px_#35080b1f,0_36px_64px_-24px_#35080b40] transition duration-300 hover:-translate-y-1.5 hover:border-brand/40 hover:shadow-[0_2px_4px_#35080b1a,0_20px_36px_-10px_#35080b2e,0_50px_84px_-26px_#35080b66]">
      <Link prefetch={false} href={href} aria-label={p.name} className="relative block overflow-hidden rounded-[18px]">
        {p.image ? (
          <span className={styles.studio + " !h-auto !p-0"}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt={p.name} loading="lazy" className={styles.pack + " aspect-5/4 w-full object-contain px-5 pt-12 pb-5 transition-transform duration-500 group-hover:scale-105"} />
          </span>
        ) : <span className="grid aspect-5/4 w-full place-items-center bg-tint text-sm text-muted">Photo on request</span>}
        <span className="absolute top-3 right-3 flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold shadow-[0_6px_16px_-4px_#35080b40]">
          <span aria-hidden="true" className={"size-2 rounded-full " + (out ? "bg-[#9b8587]" : "bg-[#1f9d57] ring-4 ring-[#1f9d57]/15")} />
          {out ? "Out of stock" : "Available"}
        </span>
      </Link>

      <div className="flex flex-1 flex-col px-2 pt-4 pb-1">
        {top && <span className="text-[11px] font-bold tracking-[0.12em] text-brand uppercase">{top}</span>}
        {badges && <span className="mt-1 flex flex-wrap gap-1">{badges.map(b => <span key={b} className="rounded-full bg-[#f7e7e9] px-2.5 py-0.5 text-[11px] font-semibold text-brand">{b}</span>)}</span>}
        <h3 className="mt-1 text-xl leading-snug font-bold tracking-tight"><Link prefetch={false} href={href} className="hover:text-brand">{p.name}</Link></h3>
        <dl className="mt-3 divide-y divide-line text-sm">
          {facts.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 py-2">
              <dt className="shrink-0 text-muted">{label}</dt>
              <dd className="min-w-0 text-right font-semibold wrap-anywhere">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-auto pt-3">
          {price && (
            <p className="flex flex-wrap items-center justify-between gap-x-3 rounded-2xl border border-brand/10 bg-linear-to-r from-[#fbeef0] to-[#fdf8f7] px-4 py-3">
              <span className="text-[11px] font-semibold tracking-wide text-muted uppercase">Indicative price</span>
              <span className="text-lg font-bold text-brand">{price}</span>
            </p>
          )}
          <div className="mt-3 grid grid-cols-2 gap-2.5 text-sm font-semibold">
            <Link prefetch={false} href={href} aria-label={"View " + p.name} className="rounded-full border border-[#35080b26] py-3 text-center transition hover:border-brand hover:bg-[#fbeef0]">
              View <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <a href={quoteHref(p.name)} target="_blank" rel="noopener noreferrer" aria-label={"Get a quote for " + p.name}
              className="flex items-center justify-center gap-2 rounded-full bg-linear-to-br from-brand to-wine py-3 text-white shadow-[0_12px_22px_-10px_#751b26] transition hover:brightness-125">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.2-.4.700-1.300.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.200c0 1.300.9 2.500 1.100 2.700s1.900 2.900 4.500 4c1.700.7 2.300.8 3.100.6.5-.1 1.500-.6 1.700-1.200s.2-1.100.2-1.200-.3-.2-.5-.3Z" /></svg>
              Quote
            </a>
          </div>
        </div>
      </div>
    </li>
  );
}
