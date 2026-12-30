import Link from "next/link";
import Navbar from "../components/Navbar";
import BannerShade from "../components/BannerShade";
import CertificateGallery, { type Certificate } from "../components/CertificateGallery";
import { getBanners, getCertificates } from "@/lib/data";

export const metadata = {
  title: "Certificates & Licenses | BioZest Healthcare",
  description:
    "Company registration, GST, import-export, FSSAI, drug licence and ISO 9001:2015 certificates of BioZest Healthcare Pvt. Ltd.",
};

export default async function Certificates() {
  const b = await getBanners();
  const certificates = (await getCertificates()).map((c, i) => ({
    slug: String((c as { slug?: string }).slug ?? (c as { id?: string }).id ?? i),
    title: String(c.title ?? ""), authority: String(c.authority ?? ""),
    idLabel: String(c.idLabel ?? ""), idValue: String(c.idValue ?? ""),
    note: String(c.note ?? ""), image: String(c.image ?? ""),
  })) satisfies Certificate[];
  const stats = [
    { value: String(certificates.length).padStart(2, "0"), label: "Certifications & licences" },
    { value: "2013", label: "Incorporated in Delhi" },
    { value: "ISO 9001", label: "Quality management certified" },
    { value: "IEC", label: "Authorised to import & export" },
  ];

  return (
    <>
      <Navbar />
      <main className="bg-[#fffbfb] pb-24 text-wine">
        <section
          className="relative isolate flex min-h-[calc(260px+var(--nav-height))] pt-[var(--nav-height)] items-center bg-cover bg-center max-sm:pb-9 sm:min-h-[calc(340px+var(--nav-height))] lg:min-h-[calc(420px+var(--nav-height))]"
          style={{ backgroundImage: `url(${b.certificatesImage})` }}
          aria-label="Certificates banner"
        >
          <BannerShade />
          <div className="mx-auto w-full max-w-[var(--page-width)] px-6">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#c9a46a]/60 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f3d8a8] backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c9a46a]" /> Verified &amp; compliant
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-[#ffdadc] sm:text-5xl lg:text-6xl">
              {b.certificatesTitle} <span className="font-serif italic text-[#ffb6bf]">{b.certificatesAccent}</span>
            </h1>
            <p className="mt-3 max-w-md text-base text-white/85 sm:text-lg">{b.certificatesText}</p>
          </div>
        </section>
        <section className="relative z-10 mx-auto -mt-12 max-w-[var(--page-width)] px-4 sm:px-8" aria-label="Highlights">
          {/* one row of four on every screen; only the type gets smaller */}
          <dl className="grid grid-cols-4 divide-x divide-[#efe3cf] overflow-hidden rounded-3xl border border-[#e9d9c4] bg-white shadow-[0_24px_60px_#45091820] max-sm:rounded-2xl">
            {stats.map((x) => (
              <div key={x.label} className="px-1 py-4 text-center sm:px-3 sm:py-6 lg:px-6 lg:py-7">
                <dt className="whitespace-nowrap font-serif text-[clamp(13px,3.9vw,22px)] font-semibold text-brand sm:text-2xl md:text-3xl lg:text-4xl">{x.value}</dt>
                <dd className="mt-1 text-[clamp(7px,2.1vw,10px)] leading-snug font-medium uppercase text-muted sm:mt-1.5 sm:text-[10px] lg:text-xs lg:tracking-[0.14em]">{x.label}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="mx-auto mt-20 max-w-[var(--page-width)] px-4 sm:px-8" aria-label="Company certificates">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#a8803f]">
            <span className="h-px w-10 bg-[#c9a46a]" /> Trust, verified
          </p>
          <h2 className="mt-3 w-full text-3xl font-semibold tracking-tight sm:text-4xl">
            Built on compliance. <span className="font-serif italic text-brand">Certified for quality.</span>
          </h2>
          <p className="mb-12 mt-5 w-full text-base leading-relaxed text-muted sm:text-lg">
            BioZest Healthcare Pvt. Ltd. is a registered pharmaceutical supplier and exporter,
            operating in full compliance with the regulatory requirements of India. Our
            incorporation, GST, import-export (IEC) and FSSAI registrations, wholesale drug licence, together with our
            ISO 9001:2015 quality certification, are presented below. Select any certificate
            to view it in full size.
          </p>
          <CertificateGallery items={certificates} />
        </section>
        <section className="mx-auto mt-24 max-w-[var(--page-width)] px-4 sm:px-8" aria-label="Request documents">
          <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#4a0d15] via-[#751b26] to-[#35080b] px-8 py-14 text-center text-white shadow-[0_30px_80px_#35080b55] sm:px-16">
            <span aria-hidden className="pointer-events-none absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-[#e3c88f] to-transparent" />
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e3c88f]">Documentation on request</p>
            <h2 className="mx-auto mt-4 max-w-2xl font-serif text-3xl font-semibold sm:text-4xl">
              Need documents for verification or tender submission?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-white/75">
              Our team will share the required registrations and licences promptly.
            </p>
            <Link href="/contact" className="mt-8 inline-flex rounded-full bg-white px-8 py-3 text-sm font-semibold text-wine shadow-lg transition-transform hover:-translate-y-0.5">
              Contact our team
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
