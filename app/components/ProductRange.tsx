import Image from "next/image";

const catalogue = "https://www.biozest.in/";
const products = [
  ["Anticancer Injections", "oncology", "anticancer-injections", "bg-[#fff1f4]"],
  ["Antibiotic Injections", "antibiotic", "antibiotic-injection", "bg-[#fff7ec]"],
  ["Antifungal Medicines", "antifungal", "antifungal-medicines", "bg-[#f7f3fc]"],
  ["Pharmaceutical Injections", "pharma", "pharmaceutical-injection", "bg-[#effaf6]"],
];

const facts = [
  ["2013", "Year established", "M4 5h16v16H4zM4 10h16M8 3v4m8-4v4M9 15l2 2 4-4"],
  ["New Delhi", "Head office, India", "M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M9 10a3 3 0 1 0 6 0 3 3 0 1 0-6 0"],
  ["Global supply", "Pharmaceutical exports", "M2 12h20M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M8 12a4 10 0 1 0 8 0 4 10 0 1 0-8 0"],
];

const label = "mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#962f43]";
const heading = "text-3xl font-semibold leading-[1.12] tracking-tight text-[#400c15] xl:text-[2.5rem]";
const button = "mt-6 inline-flex items-center gap-5 rounded-full border border-[#751b26] px-6 py-3 text-sm font-semibold transition-colors";

export default function ProductRange() {
  return (
    <>
      <section aria-labelledby="range-title" className="mx-auto grid max-w-[1480px] items-center gap-8 px-5 py-14 sm:px-10 lg:grid-cols-[1fr_2.2fr] lg:py-20">
        <div>
          <p className={label}>Our Products</p>
          <h2 id="range-title" className={heading}>Explore our pharmaceutical range</h2>
          <p className="mt-4 max-w-md leading-7 text-[#634e52]">
            Browse medicines by category to find product names, available strengths and pack sizes.
          </p>
          <a className={`${button} text-[#751b26] hover:bg-[#751b26] hover:text-white`} href={catalogue + "pharmaceutical-injection-and-pharmaceutical-tablets.html"}>
            View All Products <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:gap-5">
          {products.map(([name, photo, slug, tint]) => (
            <a key={slug} href={catalogue + slug + ".html"} className={`group flex flex-col overflow-hidden rounded-xl ${tint} motion-safe:transition-transform motion-safe:hover:-translate-y-1`}>
              <Image src={`/range-${photo}.webp`} alt="" width={480} height={480} sizes="(max-width: 639px) 46vw, 240px" className="w-full" />
              <h3 className="grow px-3 pt-4 text-sm font-semibold leading-snug text-[#3c171d] xl:px-5 xl:text-base">{name}</h3>
              <span className="flex items-center gap-2 px-3 py-4 text-sm font-medium text-[#751b26] xl:px-5">
                Explore <span aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1">→</span>
              </span>
            </a>
          ))}
        </div>
      </section>
      <section id="about" aria-labelledby="about-title" className="relative isolate scroll-mt-16 overflow-hidden bg-[#fff1f2]">
        <div className="relative h-52 sm:h-72 lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:h-full lg:w-[45%]">
          <Image src="/healthcare-banner.webp" alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover object-right" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#fff1f2] via-transparent lg:bg-gradient-to-r lg:via-[#fff1f2]/40" />
        </div>
        <div className="mx-auto grid max-w-[1480px] items-center gap-8 px-5 pb-12 sm:grid-cols-[1.2fr_1fr] sm:px-10 lg:grid-cols-[33%_32%] lg:gap-12 lg:py-16">
          <div>
            <p className={label}>About Us</p>
            <h2 id="about-title" className={heading}>BioZest Healthcare</h2>
            <p className="mt-4 leading-7 text-[#634e52]">
              We help hospitals and distributors source medicines from India. Our New Delhi team checks availability, confirms pack sizes and arranges export paperwork.
            </p>
            <a href="#contact" className={`${button} bg-[#751b26] text-white hover:bg-[#460f16]`}>
              Our Mission <span aria-hidden="true">→</span>
            </a>
          </div>
          <ul className="grid gap-6 border-[#751b2626] sm:border-l sm:pl-8 xl:pl-14">
            {facts.map(([title, detail, path]) => (
              <li key={title} className="flex items-center gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#f6dfe3] text-[#751b26]">
                  <svg aria-hidden="true" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={path} /></svg>
                </span>
                <div><strong className="block text-xl text-[#460f16]">{title}</strong><span className="text-sm text-[#634e52]">{detail}</span></div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
