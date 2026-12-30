import Image from "next/image";
import { getSection } from "@/lib/data";
import Link from "next/link";
import { externalImage } from "@/lib/media";

const benefitIcons = [
  "M12 21C9 18 2 14 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 6-7 10-10 13ZM3 11h5l2-3 3 6 2-3h6",
  "M4 7a3 3 0 1 0 6 0 3 3 0 1 0-6 0M14 7a3 3 0 1 0 6 0 3 3 0 1 0-6 0M2 20v-3q0-5 6-5M22 20v-3q0-5-6-5M10 14a2 2 0 1 0 4 0 2 2 0 1 0-4 0M8 21q0-4 4-4t4 4",
  "M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20Z",
];

export default async function FamilyWellness() {
  const c = await getSection("wellness");
  return (
    <section aria-labelledby="wellness-title" className="bg-white">
      <div className="mx-auto grid max-w-[var(--page-width)] items-center gap-8 px-5 py-12 max-sm:gap-5 max-sm:py-7 sm:px-10 md:grid-cols-2 lg:py-16 xl:grid-cols-[36%_1fr_25%] xl:gap-12">
        <div className="relative aspect-[3/2] overflow-hidden rounded-3xl bg-[#fff1f2] max-sm:aspect-[16/9] max-sm:rounded-2xl md:aspect-[5/4] xl:aspect-[3/2]">
          <Image src={c.image} unoptimized={externalImage(c.image)} alt="A smiling family outdoors with their daughter on her father's shoulders" fill sizes="(min-width: 1280px) 510px, (min-width: 768px) 50vw, 100vw" className="object-cover object-left" />
        </div>
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#962f43] max-sm:mb-1.5 max-sm:text-[10px]">{c.label}</p>
          <h2 id="wellness-title" className="text-balance text-3xl font-semibold leading-[1.12] tracking-tight text-[#400c15] xl:text-[2.5rem]">{c.title}</h2>
          <p className="mt-4 max-w-md leading-7 text-[#634e52] max-sm:mt-2 max-sm:text-[13px] max-sm:leading-[1.65]">{c.text}</p>
          <Link href="/services" className="mt-6 inline-flex items-center gap-5 rounded-full border border-[#751b26] bg-[#751b26] px-6 py-3 text-sm font-semibold text-white max-sm:mt-4 max-sm:gap-3 max-sm:px-4 max-sm:py-2 max-sm:text-xs transition-colors hover:bg-[#460f16]">
            {c.button} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ul className="grid gap-5 border-[#751b2626] max-xl:border-t max-xl:pt-7 max-sm:grid-cols-3 max-sm:gap-2 max-sm:pt-4 md:col-span-2 md:grid-cols-3 xl:col-span-1 xl:grid-cols-1 xl:gap-7 xl:border-l xl:pl-9">
          {c.benefits.map((name, i) => { const path = benefitIcons[i % benefitIcons.length]; return (
            <li key={i} className="flex items-center gap-4 text-base font-semibold text-[#460f16] max-sm:flex-col max-sm:gap-1.5 max-sm:text-center max-sm:text-[11px] max-sm:leading-snug xl:text-lg">
              <span className="grid size-12 shrink-0 max-sm:size-9 place-items-center rounded-full bg-[#f6dfe3] text-[#751b26]">
                <svg aria-hidden="true" className="max-sm:size-[18px]" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d={path} />
                </svg>
              </span>
              {name}
            </li>
          ); })}
        </ul>
      </div>
    </section>
  );
}
