import { getGallery, getPage } from "@/lib/data";
import { externalImage } from "@/lib/media";
﻿import Gallery from "./Gallery";
import Image from "next/image";
import Navbar from "../components/Navbar";

export const metadata = { title: "Corporate Gallery | BioZest Healthcare" };

export default async function CorporateGallery() {
  const [photos, content] = await Promise.all([getGallery(), getPage("aboutPage")]);
  const { team } = content;
  return (
    <>
      <Navbar />
      <main className="bg-[#fdf9f7] pt-[var(--nav-height)] text-wine">
        <header className="bg-linear-to-br from-[#31070e] to-[#791e31] px-5 pt-14 pb-28 text-center text-white">
          <p className="text-xs font-semibold tracking-[0.22em] text-rose-200 uppercase">{content.galleryKicker}</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">{content.galleryTitle}</h1>
        </header>
        <div className="mx-auto -mt-16 max-w-[var(--page-width)] px-[clamp(16px,2vw,36px)] pb-20">
          {photos.length > 0 && <Gallery photos={photos} />}
          <section aria-labelledby="team-title" className="mx-auto mt-20 max-w-[var(--page-width)]">
            <div className="text-center">
              <p className="text-xs font-bold tracking-[0.24em] text-berry uppercase">{content.galleryTeamLabel}</p>
              <h2 id="team-title" className="mt-3 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">{content.galleryTeamTitle} <em className="font-normal text-brand">{content.galleryTeamAccent}</em></h2>
              <span aria-hidden="true" className="mx-auto mt-5 block h-0.5 w-20 rounded-full bg-linear-to-r from-transparent via-berry to-transparent" />
            </div>
            {/* the first two are the directors: shown larger, on their own row */}
            {[team.slice(0, 2), team.slice(2)].map((row, i) => (
              <ul key={i} className="mt-10 flex flex-wrap justify-center gap-3 sm:gap-7">
                {row.map(({ image, name, role }, n) => (
                  <li key={n} className={`group w-[calc(50%-6px)] rounded-[22px] border border-line bg-white p-2 text-center shadow-[0_10px_30px_-18px_#35080b66] transition duration-300 hover:border-berry/40 hover:shadow-[0_24px_45px_-20px_#35080b80] motion-safe:hover:-translate-y-1.5 sm:p-3 ${i ? "md:w-[calc(25%-21px)]" : "md:w-[340px]"}`}>
                    <div className="overflow-hidden rounded-2xl bg-tint">
                      {image && <Image src={image} unoptimized={externalImage(image)} alt={name} width={428} height={534}
                        sizes="(max-width: 767px) 48vw, 340px" className="aspect-[4/5] w-full object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-105" />}
                    </div>
                    <h3 className="mt-4 font-serif text-base font-semibold leading-snug sm:text-xl">{name}</h3>
                    <p className="mt-1.5 mb-2 text-[10px] font-semibold tracking-[0.14em] text-berry uppercase sm:text-xs">{role}</p>
                  </li>
                ))}
              </ul>
            ))}
          </section>
        </div>
      </main>
    </>
  );
}
