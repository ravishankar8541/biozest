import Navbar from "../components/Navbar";
import Services from "../components/Services";
import ServiceProcess from "./ServiceProcess";
import WhoWeServe from "./WhoWeServe";

export const metadata = { title: "Services | BioZest Healthcare" };

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-[var(--nav-height)]">
        <section
          className="relative flex min-h-[260px] items-center bg-cover bg-center text-wine sm:min-h-[340px] lg:min-h-[420px]"
          style={{ backgroundImage: "url(/about-banner.webp)" }}
          aria-label="Services banner"
        >
          <div className="mx-auto w-full max-w-6xl px-6">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">Services</h1>
            <p className="mt-3 max-w-md text-base text-muted sm:text-lg">
              Medicine sourcing, supply and export support.
            </p>
          </div>
        </section>
        <Services />
        <ServiceProcess />
        <WhoWeServe />
      </main>
    </>
  );
}
