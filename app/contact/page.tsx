import { getBanners, getPage, getSettings } from "@/lib/data";
import Navbar from "../components/Navbar";
import BannerShade from "../components/BannerShade";
import ContactSection, { OfficeMap } from "../components/ContactSection";
import FAQ from "../components/FAQ";

export const metadata = { title: "Contact Us | BioZest Healthcare" };

export default async function Contact() {
  const [b, { phone1, phone2, email, address }, content] = await Promise.all([getBanners(), getSettings(), getPage("otherPages")]);
  return (
    <>
      <Navbar />
      <main className="text-wine">
        <section
          className="relative isolate flex px-[clamp(16px,4vw,48px)] min-h-[calc(280px+var(--nav-height))] pb-10 pt-[calc(var(--nav-height)+2.5rem)] items-center bg-cover bg-center sm:min-h-[calc(320px+var(--nav-height))] lg:min-h-[calc(370px+var(--nav-height))]"
          style={{ backgroundImage: `url(${b.contactImage})` }}
          aria-label="Contact Us banner"
        >
          <BannerShade />
          <div className="mx-auto w-full max-w-[var(--page-width)]">
            <h1 className="text-4xl font-semibold tracking-tight text-[#ffdadc] sm:text-5xl lg:text-6xl">{b.contactTitle}</h1>
            <p className="mt-3 max-w-md text-base text-white/85 sm:text-lg">{b.contactText}</p>
          </div>
        </section>
        <ContactSection phone1={phone1} phone2={phone2} email={email} address={address} content={content} />
        <FAQ />
        <OfficeMap address={address} title={content.mapTitle} />
      </main>
    </>
  );
}
