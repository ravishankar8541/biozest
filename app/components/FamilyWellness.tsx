import Image from "next/image";
import Link from "next/link";

const benefits = [
  ["Better Health", "M12 21C9 18 2 14 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 6-7 10-10 13ZM3 11h5l2-3 3 6 2-3h6"],
  ["Stronger Families", "M4 7a3 3 0 1 0 6 0 3 3 0 1 0-6 0M14 7a3 3 0 1 0 6 0 3 3 0 1 0-6 0M2 20v-3q0-5 6-5M22 20v-3q0-5-6-5M10 14a2 2 0 1 0 4 0 2 2 0 1 0-4 0M8 21q0-4 4-4t4 4"],
  ["Healthier Communities", "M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20Z"],
];

export default function FamilyWellness() {
  return (
    <section aria-labelledby="wellness-title" className="relative isolate overflow-hidden bg-[#fff1f2]">
      <div className="relative h-52 sm:h-72 lg:absolute lg:inset-y-0 lg:left-0 lg:-z-10 lg:h-full lg:w-[45%]">
        <Image src="/family-wellness.webp" alt="A smiling family outdoors with their daughter on her father's shoulders" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover object-left-top" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#fff1f2] via-transparent lg:bg-gradient-to-l lg:via-[#fff1f2]/40" />
      </div>
      <div className="mx-auto grid max-w-[1480px] items-center gap-8 px-5 pb-12 sm:grid-cols-[1.2fr_1fr] sm:px-10 lg:grid-cols-[1fr_1fr] lg:gap-12 lg:py-16 lg:pl-[47%] xl:pl-[48%]">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#962f43]">Health &amp; Wellness</p>
          <h2 id="wellness-title" className="text-3xl font-semibold leading-[1.12] tracking-tight text-[#400c15] xl:text-[2.5rem]">
            Healthy choices for a brighter tomorrow
          </h2>
          <p className="mt-4 max-w-md leading-7 text-[#634e52]">
            Explore patient assistance programs that can help families access the medicines they need.
          </p>
          <Link href="/patient-assistance-programs" className="mt-6 inline-flex items-center gap-5 rounded-full border border-[#751b26] bg-[#751b26] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#460f16]">
            Learn More <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ul className="grid gap-6 border-[#751b2626] sm:border-l sm:pl-8 xl:pl-14">
          {benefits.map(([name, path]) => (
            <li key={name} className="flex items-center gap-4 text-base font-semibold text-[#460f16] xl:text-lg">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#f6dfe3] text-[#751b26]">
                <svg aria-hidden="true" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d={path} />
                </svg>
              </span>
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
