import Navbar from "../components/Navbar";
import ContactSection, { OfficeMap } from "../components/ContactSection";
import FAQ from "../components/FAQ";

export const metadata = { title: "Contact Us | BioZest Healthcare" };

export default function Contact() {
  return (
    <>
      <Navbar />
      <main className="text-wine">
        <section
          className="relative flex px-[clamp(16px,4vw,48px)] min-h-[calc(280px+var(--nav-height))] pb-10 pt-[calc(var(--nav-height)+2.5rem)] items-center bg-cover bg-center sm:min-h-[calc(320px+var(--nav-height))] lg:min-h-[calc(370px+var(--nav-height))]"
          style={{ backgroundImage: "url(/about-banner.webp)" }}
          aria-label="Contact Us banner"
        >
          <div className="mx-auto w-full max-w-[1320px]">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">Contact Us</h1>
            <p className="mt-3 max-w-md text-base text-muted sm:text-lg">
              Ask about medicine availability, pricing or international shipping.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5 text-sm font-semibold">
              <a className="rounded-full bg-brand px-6 py-3.5 text-white transition-colors hover:bg-wine" href="#enquiry">Send an enquiry ?</a>
              <a className="text-brand underline underline-offset-4" href="#office-map">Find our office</a>
            </div>
          </div>
        </section>
        <ContactSection />
        <FAQ />
        <OfficeMap />
      </main>
    </>
  );
}
