import Navbar from "../components/Navbar";
import AboutContent from "../components/AboutContent";

export const metadata = { title: "About Us | BioZest Healthcare" };

export default function About() {
  return (
    <>
      <Navbar />
      <main className="pt-[var(--nav-height)] text-wine">
        <section
          className="relative flex min-h-[260px] items-center bg-cover bg-center sm:min-h-[340px] lg:min-h-[420px]"
          style={{ backgroundImage: "url(/about-banner.webp)" }}
          aria-label="About Us banner"
        >
          <div className="mx-auto w-full max-w-6xl px-6">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">About Us</h1>
            <p className="mt-3 max-w-md text-base text-muted sm:text-lg">
              Quality pharmaceuticals, delivered worldwide.
            </p>
          </div>
        </section>
        <AboutContent />
      </main>
    </>
  );
}
