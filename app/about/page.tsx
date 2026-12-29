import { getBanners } from "@/lib/data";
import Navbar from "../components/Navbar";
import AboutContent from "../components/AboutContent";

export const metadata = { title: "About Us | BioZest Healthcare" };

export default async function About() {
  const b = await getBanners();
  return (
    <>
      <Navbar />
      <main className="text-wine">
        <section
          className="relative flex min-h-[calc(260px+var(--nav-height))] pt-[var(--nav-height)] items-center bg-cover bg-center sm:min-h-[calc(340px+var(--nav-height))] lg:min-h-[calc(420px+var(--nav-height))]"
          style={{ backgroundImage: `url(${b.aboutImage})` }}
          aria-label="About Us banner"
        >
          <div className="mx-auto w-full max-w-6xl px-6">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">{b.aboutTitle}</h1>
            <p className="mt-3 max-w-md text-base text-muted sm:text-lg">{b.aboutText}</p>
          </div>
        </section>
        <AboutContent />
      </main>
    </>
  );
}
