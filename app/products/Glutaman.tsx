import GlutamanGallery from "./GlutamanGallery";

const specs = [
  ["Brand", "Glutax"],
  ["Brand Name", "Glutax"],
  ["Composition", "Glutathione + Vitamin C"],
  ["Product Form", "Lyophilized Powder"],
  ["Strength", "600 mg"],
  ["Packaging Size", "10 ml Vials"],
  ["Form", "Lyophilized Powder"],
  ["Route of Administration", "Intravenous (IV)"],
  ["Usage/Application", "Antioxidant"],
  ["Packaging Type", "Vial"],
  ["Country of Origin", "Made in India"],
  ["Indicative price", "\u20b9750 per vial"],
  ["Benefit/Purpose", "Antioxidant, Skin Glowing, Skin Whitening, Energy Booster, Skin Rejuvenation/Booster, Liver Detoxification, Anti-Aging"],
];

const message = encodeURIComponent("Hello BioZest, please share the current price, pack details, batch expiry and availability for Glutaman 600 mg.");

export default function Glutaman() {
  return (
    <section aria-labelledby="products-heading" className="bg-[#fdf9f7] px-4 py-10 text-wine sm:px-8 lg:py-14">
      <h2 id="products-heading" className="mb-8 flex items-center justify-center gap-5 font-serif text-4xl font-semibold sm:text-5xl">
        <span className="h-px w-16 bg-linear-to-r from-transparent to-berry/60 sm:w-24" />
        <span>Our <em className="font-normal text-brand">Products</em></span>
        <span className="h-px w-16 bg-linear-to-l from-transparent to-berry/60 sm:w-24" />
      </h2>
      <article id="glutaman-600-mg" className="mx-auto grid max-w-[1240px] scroll-mt-32 items-center overflow-hidden rounded-2xl border border-line bg-white shadow-[0_12px_36px_#35080b0d] md:grid-cols-[38%_1fr] lg:grid-cols-[32%_1fr]">
        <GlutamanGallery />
        <div className="min-w-0 px-5 py-6 sm:px-8 lg:pl-4">
          <h3 className="mb-3 border-b border-line pb-3 text-[23px] font-bold leading-tight">Glutaman 600 mg</h3>
          <dl className="grid gap-x-6 gap-y-2 text-sm leading-5 lg:grid-cols-2 xl:text-[15px]">
            {specs.map(([label, value]) => (
              <div key={label} className={label === "Benefit/Purpose"
                ? "grid grid-cols-[42%_1fr] gap-3 lg:col-span-2 lg:grid-cols-[20%_1fr]"
                : "grid grid-cols-[42%_1fr] gap-3"}>
                <dt className="font-semibold">{label}</dt>
                <dd className="text-muted">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-3 text-sm leading-relaxed text-muted">
            <h4 className="font-semibold text-brand">Product information</h4>
            <p className="mt-2">The packaging shows Glutaman, but the supplier lists the brand as Glutax and refers to Glutameg in the description. Please confirm the brand, pack size and expiry date with our team before ordering. The supplier’s claims about benefits have not been independently verified.</p>
          </div>
          <a href={"https://wa.me/919999501258?text=" + message} target="_blank" rel="noopener noreferrer"
            aria-label="Send inquiry for Glutaman on WhatsApp"
            className="mx-auto mt-5 block w-fit rounded-xl bg-brand px-10 py-3.5 text-center text-sm font-semibold text-white transition-colors hover:bg-wine">
            Send Inquiry
          </a>
        </div>
      </article>
    </section>
  );
}
