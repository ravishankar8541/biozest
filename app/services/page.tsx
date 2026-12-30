import { getBanners } from "@/lib/data";
import Navbar from "../components/Navbar";
import Services from "../components/Services";
import ServiceProcess from "./ServiceProcess";
import WhoWeServe from "./WhoWeServe";

export const metadata = { title: "Services | BioZest Healthcare" };

export default async function ServicesPage() {
  const b = await getBanners();
  return (
    <>
      <Navbar />
      <main>
        <section
          className="relative flex min-h-[calc(260px+var(--nav-height))] pt-[var(--nav-height)] items-center bg-cover bg-center text-wine sm:min-h-[calc(340px+var(--nav-height))] lg:min-h-[calc(420px+var(--nav-height))]"
          style={{ backgroundImage: `url(${b.servicesImage})` }}
          aria-label="Services banner"
        >
          <div className="mx-auto w-full max-w-[var(--page-width)] px-6">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">{b.servicesTitle}</h1>
            <p className="mt-3 max-w-md text-base text-muted sm:text-lg">{b.servicesText}</p>
          </div>
        </section>
        <Services />
        <ServiceProcess />
        <WhoWeServe />
      </main>
    </>
  );
}
