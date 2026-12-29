import { getGallery } from "@/lib/data";
﻿import Gallery from "./Gallery";
import Image from "next/image";
import { team } from "@/lib/team";
import Navbar from "../components/Navbar";

export const metadata = { title: "Corporate Gallery | BioZest Healthcare" };

export default async function CorporateGallery() {
  const photos = await getGallery();
  return (
    <>
      <Navbar />
      <main className="bg-[#fdf9f7] pt-[var(--nav-height)] text-wine">
        <header className="bg-linear-to-br from-[#31070e] to-[#791e31] px-5 pt-14 pb-28 text-center text-white">
          <p className="text-xs font-semibold tracking-[0.22em] text-rose-200 uppercase">BioZest Healthcare</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">Corporate Gallery</h1>
        </header>
        <div className="mx-auto -mt-16 max-w-[1720px] px-[clamp(16px,2vw,36px)] pb-20">
          {photos.length > 0 && <Gallery photos={photos} />}
          <h2 className="mt-14 mb-7 text-3xl font-bold tracking-tight">Meet our team</h2>
          <div className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-4">
            {team.map(({ img, name, role }) => (
              <figure key={img}>
                <Image src={`/team/${img}.webp`} alt={name} width={428} height={534}
                  sizes="(max-width: 768px) 48vw, (max-width: 1720px) 24vw, 398px" className="aspect-[4/5] w-full rounded-2xl object-cover" />
                <figcaption className="mt-3 font-semibold">{name}<span className="block text-sm font-normal text-muted">{role}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
