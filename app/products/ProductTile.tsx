import { productRoutes } from "@/lib/productRoutes";
import Link from "next/link";
import { getSettings } from "@/lib/data";
import { waHref } from "@/lib/contact";
import styles from "./PackPhoto.module.css";

type Props = {
  category: string;
  product: { slug: string; name: string; image: string; specs: string[][]; mrp?: string; availability?: string };
  badges?: string[];
  eyebrow?: string; // small line above the name; the manufacturer when not given
};

export const spec = (specs: string[][], label: RegExp) => specs.find(([l]) => label.test(l))?.[1];
export const quoteHref = (phone: string, name: string) =>
  waHref(phone, `Hello BioZest, please share the current price, pack details, batch expiry and availability for ${name}.`);

export default async function ProductTile({ category, product: p, badges, eyebrow }: Props) {
  const { phone1 } = await getSettings();
  const href = (await productRoutes()).legacy.get(category + "/" + p.slug)?.href ?? `/products/${category}/${p.slug}`;
  const top = eyebrow ?? spec(p.specs, /manufactur|marketed|company/i);
  const mrp = p.mrp?.trim() || spec(p.specs, /^m\.?r\.?p\.?$/i);
  const price = spec(p.specs, /price/i) || (mrp ? "MRP " + mrp : undefined);
  const out = p.availability === "out";
  // [value, icon path, is price]
  const facts = ([
    [spec(p.specs, /^strength$/i), "m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7ZM8.5 8.5l7 7", false],
    [spec(p.specs, /composition/i), "M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.500 15h9", false],
    [spec(p.specs, /^pack(aging)?( size)?$/i), "M21 8 12 3 3 8v8l9 5 9-5V8ZM3 8l9 5 9-5M12 13v8", false],
    [price, "M3 12V4h8l10 10-8 8L3 12ZM7.500 8h.01", true],
  ] as const).filter(f => f[0]);
  const button = "flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] font-semibold text-white transition hover:brightness-125";

  return (
    <li className="group flex w-full max-w-[340px] flex-col overflow-hidden rounded-2xl border border-[#35080b14] bg-white text-left text-wine shadow-[0_2px_6px_#35080b12,0_14px_30px_-16px_#35080b33] transition duration-300 hover:-translate-y-1.5 hover:border-brand/35 hover:shadow-[0_24px_44px_-20px_#35080b66] max-sm:max-w-[360px]">
      <Link prefetch={false} href={href} aria-label={p.name} className="relative block">
        {p.image ? (
          <span className={styles.studio + " !h-auto !p-0"}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt={p.name} loading="lazy" className={styles.pack + " aspect-5/4 w-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"} />
          </span>
        ) : <span className="grid aspect-5/4 w-full place-items-center bg-tint text-sm text-muted">Photo on request</span>}
        <span className={"absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-semibold text-white shadow-[0_4px_10px_-3px_#35080b66] " + (out ? "bg-[#8d7a7c]" : "bg-[#1f9d57]")}>
          {out ? "Out of stock" : "Available"}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        {top && <span className="text-[11px] tracking-wide text-muted uppercase">{top}</span>}
        {badges && <span className="mt-1 flex flex-wrap gap-1">{badges.map(b => <span key={b} className="rounded-full bg-[#f7e7e9] px-2.5 py-0.5 text-[11px] font-semibold text-brand">{b}</span>)}</span>}
        <h3 className="mt-1.5 text-[17px] leading-snug font-bold tracking-tight"><Link prefetch={false} href={href} className="hover:text-brand">{p.name}</Link></h3>
        <ul className="mt-3 mb-4 grid grid-cols-2 gap-x-3 gap-y-2 text-[13px]">
          {facts.map(([value, path, isPrice]) => (
            <li key={path} title={value} className={"flex min-w-0 items-center gap-1.5 " + (isPrice ? "font-bold text-brand" : "text-muted")}>
              <svg aria-hidden="true" className="size-3.5 shrink-0 text-berry" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={path} /></svg>
              <span className={isPrice ? "leading-tight" : "truncate"}>{value}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-3">
          <span className={"flex items-center gap-1.5 text-[13px] font-semibold whitespace-nowrap " + (out ? "text-[#8d7a7c]" : "text-[#1f9d57]")}>
            <span aria-hidden="true" className="size-2 rounded-full bg-current" />
            {out ? "Sold out" : "In Stock"}
          </span>
          <span className="flex gap-2">
            <Link prefetch={false} href={href} aria-label={"View " + p.name} className={button + " bg-wine"}>
              <svg aria-hidden="true" className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.500-7 10-7 10 7 10 7-3.500 7-10 7S2 12 2 12Zm7 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0" /></svg>
              View
            </Link>
            <a href={quoteHref(phone1, p.name)} target="_blank" rel="noopener noreferrer" aria-label={"Get a quote for " + p.name} className={button + " bg-brand"}>
              <svg aria-hidden="true" className="size-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M4 7h7v6l-3 5H4.500l2-5H4V7Zm9 0h7v6l-3 5h-3.500l2-5H13V7Z" /></svg>
              Quote
            </a>
          </span>
        </div>
      </div>
    </li>
  );
}
