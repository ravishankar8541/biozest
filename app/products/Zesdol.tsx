import ZesdolGallery from "./ZesdolGallery";

const specs = [
  ["Brand", "Zesdol"],
  ["Strength", "1.16%"],
  ["Pack size", "30 g"],
  ["Form", "Gel"],
  ["Pack type", "Tube"],
  ["Prescription", "Required"],
  ["Indicative price", "₹70 per tube"],
];

const enquiry = encodeURIComponent("Hello BioZest, please confirm the latest price and availability for Zesdol Gel 30 g.");

export default function Zesdol() {
  return (
    <section aria-labelledby="products-heading" className="bg-[#fdf9f7] px-4 py-10 text-wine sm:px-8 lg:py-14">
      <h2 id="products-heading" className="mb-8 flex items-center justify-center gap-5 font-serif text-4xl font-semibold sm:text-5xl">
        <span className="h-px w-16 bg-linear-to-r from-transparent to-berry/60 sm:w-24" />
        <span>Our <em className="font-normal text-brand">Products</em></span>
        <span className="h-px w-16 bg-linear-to-l from-transparent to-berry/60 sm:w-24" />
      </h2>
      <article id="zesdol-gel-30-gm-tube" className="mx-auto grid max-w-[920px] scroll-mt-32 items-center overflow-hidden rounded-2xl border border-line bg-white shadow-[0_12px_36px_#35080b0d] md:grid-cols-[44%_1fr]">
        <ZesdolGallery />
        <div className="px-5 py-6 sm:px-10 sm:py-7">
          <h3 className="mb-3 border-b border-line pb-3 text-[23px] font-bold leading-tight">Zesdol Gel 30 g Tube</h3>
          <dl className="space-y-1.5 text-[15px] leading-5">
            {specs.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[42%_1fr] gap-3">
                <dt className="font-semibold">{label}</dt>
                <dd className="text-muted">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-3 text-sm leading-relaxed text-muted">
            <h4 className="font-semibold text-brand">Composition and usage</h4>
            <p className="mt-2">Zesdol Gel contains diclofenac diethylamine, methyl salicylate, linseed oil and menthol. It is used for muscle and joint pain, including sprains and sports injuries. Follow your prescriber’s instructions.</p>
          </div>
          <a href={"https://wa.me/919643501258?text=" + enquiry} target="_blank" rel="noopener noreferrer"
            aria-label="Send inquiry for Zesdol Gel on WhatsApp"
            className="mx-auto mt-5 block w-fit rounded-xl bg-brand px-10 py-3.5 text-center text-sm font-semibold text-white transition-colors hover:bg-wine">
            Send Inquiry
          </a>
        </div>
      </article>
    </section>
  );
}
