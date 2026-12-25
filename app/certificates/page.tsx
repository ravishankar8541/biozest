import Link from "next/link";
import Navbar from "../components/Navbar";
import CertificateGallery, { type Certificate } from "../components/CertificateGallery";

export const metadata = {
  title: "Certificates & Licenses | BioZest Healthcare",
  description:
    "Company registration, GST, import-export, FSSAI and ISO 9001:2015 certificates of BioZest Healthcare Pvt. Ltd.",
};

const certificates: Certificate[] = [
  {
    slug: "incorporation",
    title: "Certificate of Incorporation",
    authority: "Ministry of Corporate Affairs",
    idLabel: "CIN",
    idValue: "U24100DL2013PTC260776",
    note: "Incorporated on 23 November 2013, Delhi.",
    image: "/certificates/incorporation.webp",
  },
  {
    slug: "gst",
    title: "GST Registration Certificate",
    authority: "Government of India · GST",
    idLabel: "GSTIN",
    idValue: "07AAFCB7330L1ZK",
    note: "Regular registration, valid from 01 July 2017.",
    image: "/certificates/gst.webp",
  },
  {
    slug: "iec",
    title: "Importer-Exporter Code (IEC)",
    authority: "Directorate General of Foreign Trade",
    idLabel: "IEC",
    idValue: "AAFCB7330L",
    note: "Issued 13 May 2023.",
    image: "/certificates/iec.webp",
  },
  {
    slug: "fssai",
    title: "FSSAI Registration",
    authority: "Food Safety and Standards Authority of India",
    idLabel: "Registration No.",
    idValue: "23325001004405",
    note: "Wholesaler & distributor. Valid up to 23 September 2031.",
    image: "/certificates/fssai.webp",
  },
  {
    slug: "iso-9001",
    title: "ISO 9001:2015",
    authority: "International Benchmarking & Certifications",
    idLabel: "Certificate No.",
    idValue: "QM/2611BE/4216",
    note: "Quality Management System. Valid up to 03 November 2029.",
    image: "/certificates/iso-9001.webp",
  },
];

const stats = [
  { value: "05", label: "Certifications & licences" },
  { value: "2013", label: "Incorporated in Delhi" },
  { value: "ISO 9001", label: "Quality management certified" },
  { value: "IEC", label: "Authorised to import & export" },
];

export default function Certificates() {
  return (
    <>
      <Navbar />
      <main className="bg-[#fffbfb] pb-24 text-wine">
        <section
          className="relative flex min-h-[calc(260px+var(--nav-height))] pt-[var(--nav-height)] items-center bg-cover bg-center sm:min-h-[calc(340px+var(--nav-height))] lg:min-h-[calc(420px+var(--nav-height))]"
          style={{ backgroundImage: "url(/about-banner.webp)" }}
          aria-label="Certificates banner"
        >
          <div className="mx-auto w-full max-w-6xl px-6">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#c9a46a]/60 bg-white/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8a6425] backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c9a46a]" /> Verified &amp; compliant
            </p>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Certificates <span className="font-serif italic text-brand">&amp; Licenses</span>
            </h1>
            <p className="mt-3 max-w-md text-base text-muted sm:text-lg">
              Registered, compliant and quality certified.
            </p>
          </div>
        </section>
        <section className="relative z-10 mx-auto -mt-12 max-w-[1560px] px-4 sm:px-8" aria-label="Highlights">
          <dl className="grid grid-cols-2 divide-[#efe3cf] overflow-hidden rounded-3xl border border-[#e9d9c4] bg-white shadow-[0_24px_60px_#45091820] lg:grid-cols-4 lg:divide-x">
            {stats.map((x) => (
              <div key={x.label} className="px-6 py-7 text-center">
                <dt className="font-serif text-3xl font-semibold text-brand sm:text-4xl">{x.value}</dt>
                <dd className="mt-1.5 text-xs font-medium uppercase tracking-[0.14em] text-muted">{x.label}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="mx-auto mt-20 max-w-[1560px] px-4 sm:px-8" aria-label="Company certificates">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#a8803f]">
            <span className="h-px w-10 bg-[#c9a46a]" /> Trust, verified
          </p>
          <h2 className="mt-3 w-full text-3xl font-semibold tracking-tight sm:text-4xl">
            Built on compliance. <span className="font-serif italic text-brand">Certified for quality.</span>
          </h2>
          <p className="mb-12 mt-5 w-full text-base leading-relaxed text-muted sm:text-lg">
            BioZest Healthcare Pvt. Ltd. is a registered pharmaceutical supplier and exporter,
            operating in full compliance with the regulatory requirements of India. Our
            incorporation, GST, import-export (IEC) and FSSAI registrations, together with our
            ISO 9001:2015 quality certification, are presented below. Select any certificate
            to view it in full size.
          </p>
          <CertificateGallery items={certificates} />
        </section>
        <section className="mx-auto mt-24 max-w-[1560px] px-4 sm:px-8" aria-label="Request documents">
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
