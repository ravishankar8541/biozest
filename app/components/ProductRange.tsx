import Link from "next/link";
import Image from "next/image";
import RangeSlider from "./RangeSlider";
import { categoryHref } from "../products/data";
import { getGroups, getSection } from "@/lib/data";
import { divisionImage, externalImage } from "@/lib/media";

const factIcons = [
  "M4 5h16v16H4zM4 10h16M8 3v4m8-4v4M9 15l2 2 4-4",
  "M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M9 10a3 3 0 1 0 6 0 3 3 0 1 0-6 0",
  "M2 12h20M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M8 12a4 10 0 1 0 8 0 4 10 0 1 0-8 0",
];

const label = "mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#962f43] max-sm:mb-1.5 max-sm:text-[10px]";
const heading = "text-3xl font-semibold leading-[1.12] tracking-tight text-[#400c15] xl:text-[2.5rem]";
const button = "mt-6 inline-flex items-center gap-5 rounded-full border border-[#751b26] px-6 py-3 text-sm font-semibold transition-colors max-sm:mt-3 max-sm:gap-3 max-sm:px-4 max-sm:py-2 max-sm:text-[11.5px]";

export default async function ProductRange() {
  const [c, groups] = await Promise.all([getSection("range"), getGroups()]);
  const divisions = groups.filter(group => group.items.length)
    .map(group => ({ ...group, image: divisionImage(c, group.slug) }));
  if (!divisions.length) return null;

  return (
    <section aria-labelledby="range-title" className="mx-auto grid max-w-[var(--page-width)] items-center gap-8 px-5 py-14 max-sm:gap-4 max-sm:py-6 sm:px-10 lg:grid-cols-[1fr_2.2fr] lg:py-20">
      <div>
        <p className={label}>{c.label}</p>
        <h2 id="range-title" className={heading}>{c.title}</h2>
        <p className="mt-4 max-w-md leading-7 text-[#634e52] max-sm:mt-2 max-sm:text-[12.5px] max-sm:leading-5">{c.text}</p>
        <Link className={`${button} text-[#751b26] hover:bg-[#751b26] hover:text-white`} href="/products">
          {c.button} <span aria-hidden="true">→</span>
        </Link>
      </div>
      <RangeSlider>
        {divisions.map(({ slug, label, image }) => (
          <Link key={slug} href={categoryHref(slug)}
            className="group relative isolate flex flex-col overflow-hidden rounded-2xl bg-[#3d0d15] text-white shadow-[0_10px_18px_-12px_#3d0d15] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#ffdadc] motion-safe:transition-transform motion-safe:hover:-translate-y-1.5 max-sm:rounded-xl">
            <span className="relative block overflow-hidden">
              <Image src={image} unoptimized={externalImage(image)} alt="" width={356} height={356} sizes="(max-width: 639px) 31vw, 240px" className="aspect-square w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-110" />
              {/* the maroon of "Our Reach" laid over the picture; pointing at the card clears it */}
              <span aria-hidden="true" style={{ background: "linear-gradient(120deg, #a8283d 0%, #6b1523 50%, #3d0d15 100%)" }}
                className="absolute inset-0 opacity-50 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-0 group-focus-visible:opacity-0" />
              <span aria-hidden="true" className="absolute inset-x-0 -bottom-px h-1/3 bg-linear-to-t from-[#3d0d15] to-transparent" />
            </span>
            <h3 className="grow px-3 pt-2 text-sm font-semibold leading-snug text-[#ffdadc] max-sm:px-1.5 max-sm:pt-1 max-sm:text-[clamp(9px,2.9vw,12px)] xl:px-5 xl:text-base">{label}</h3>
            <span className="flex items-center gap-2 px-3 py-3.5 text-sm font-medium text-white/75 transition-colors group-hover:text-white max-sm:gap-1 max-sm:px-1.5 max-sm:py-2 max-sm:text-[11px] xl:px-5">
              Explore <span aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1">→</span>
            </span>
          </Link>
        ))}
      </RangeSlider>
    </section>
  );
}

export async function AboutSection() {
  const c = await getSection("about");
  return (
    <section id="about" aria-labelledby="about-title" className="relative isolate scroll-mt-16 overflow-hidden bg-[#fff1f2]">
      <div className="relative h-52 max-sm:h-36 sm:h-72 lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:h-full lg:w-[45%]">
        <Image src={c.image} unoptimized={externalImage(c.image)} alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover object-right" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#fff1f2] via-transparent lg:bg-gradient-to-r lg:via-[#fff1f2]/40" />
      </div>
      <div className="mx-auto grid max-w-[var(--page-width)] items-center gap-8 px-5 pb-12 max-sm:gap-5 max-sm:pb-7 sm:grid-cols-[1.2fr_1fr] sm:px-10 lg:grid-cols-[33%_32%] lg:gap-12 lg:py-16">
        <div>
          <p className={label}>{c.label}</p>
          <h2 id="about-title" className={heading}>{c.title}</h2>
          <p className="mt-4 leading-7 text-[#634e52] max-sm:mt-2 max-sm:text-[13px] max-sm:leading-[1.65]">{c.text}</p>
          <Link href="/about" className={`${button} bg-[#751b26] text-white hover:bg-[#460f16]`}>
            {c.button} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ul className="grid gap-6 border-[#751b2626] max-sm:grid-cols-3 max-sm:gap-2 sm:border-l sm:pl-8 xl:pl-14">
          {c.facts.map(({ title, detail }, i) => { const path = factIcons[i % factIcons.length]; return (
            <li key={i} className="flex items-center gap-4 max-sm:flex-col max-sm:gap-1.5 max-sm:text-center">
              <span className="grid size-12 shrink-0 max-sm:size-9 place-items-center rounded-full bg-[#f6dfe3] text-[#751b26]">
                <svg aria-hidden="true" className="max-sm:size-[18px]" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={path} /></svg>
              </span>
              <div><strong className="block text-xl text-[#460f16] max-sm:text-[13px]">{title}</strong><span className="text-sm text-[#634e52] max-sm:block max-sm:text-[10.5px] max-sm:leading-snug">{detail}</span></div>
            </li>
          ); })}
        </ul>
      </div>
    </section>
  );
}
