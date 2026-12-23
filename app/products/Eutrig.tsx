import CoriosurgeGallery from "./CoriosurgeGallery";

const views = [
  { src: "/eutrig/1.png", label: "Eutrig-HP 2000 IU carton, front and back" },
];

const specs = [
  ["Brand", "Eutrig-HP 2000 IU"],
  ["Strength", "2000 IU"],
  ["Form", "Lyophilized Powder"],
  ["Indicative price", "\u20b9160 per piece"],
  ["Type", "Highly Purified"],
  ["Pharmacopoeia Standard", "IP"],
  ["Storage Condition", "Below 25\u00b0C"],
  ["Prescription", "Prescription (Rx) only"],
  ["Composition", "Human Chorionic Gonadotrophin IP 2000 IU"],
  ["Route of Administration", "Subcutaneous (SC) / Intramuscular (IM)"],
  ["Packaging Type", "Vial (1 vial with solvent ampoule)"],
  ["Uses", "Male Hypogonadism, IVF Support, Ovulation Induction, Infertility Treatment, Cryptorchidism, Pregnancy Support"],
];

const message = encodeURIComponent("Hello BioZest, please share the current price, pack details, batch expiry and availability for Eutrig-HP 2000 IU Injection.");

export default function Eutrig() {
  return (
    <section aria-labelledby="products-heading" className="bg-[#fdf9f7] px-4 py-10 text-wine sm:px-8 lg:py-14">
      <h2 id="products-heading" className="mb-8 flex items-center justify-center gap-5 font-serif text-4xl font-semibold sm:text-5xl">
        <span className="h-px w-16 bg-linear-to-r from-transparent to-berry/60 sm:w-24" />
        <span>Our <em className="font-normal text-brand">Products</em></span>
        <span className="h-px w-16 bg-linear-to-l from-transparent to-berry/60 sm:w-24" />
      </h2>
      <article id="eutrig-hp-2000-iu" className="mx-auto grid max-w-[1240px] scroll-mt-32 items-center overflow-hidden rounded-2xl border border-line bg-white shadow-[0_12px_36px_#35080b0d] md:grid-cols-[38%_1fr] lg:grid-cols-[32%_1fr]">
        <CoriosurgeGallery views={views} />
        <div className="min-w-0 px-5 py-6 sm:px-8 lg:pl-4">
          <h3 className="mb-3 border-b border-line pb-3 text-[23px] font-bold leading-tight">Eutrig-HP 2000 IU Injection</h3>
          <dl className="grid gap-x-6 gap-y-2 text-sm leading-5 lg:grid-cols-2 xl:text-[15px]">
            {specs.map(([label, value]) => (
              <div key={label} className={label === "Uses" || label === "Packaging Type"
                ? "grid grid-cols-[42%_1fr] gap-3 lg:col-span-2 lg:grid-cols-[20%_1fr]"
                : "grid grid-cols-[42%_1fr] gap-3"}>
                <dt className="font-semibold">{label}</dt>
                <dd className="text-muted">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-3 text-sm leading-relaxed text-muted">
            <h4 className="font-semibold text-brand">Product information</h4>
            <p className="mt-2">Eutrig-HP 2000 IU is a highly purified, lyophilized human chorionic gonadotrophin (HCG) injection for subcutaneous or intramuscular use. It is used in fertility treatment, including ovulation induction and IVF support, and in male hypogonadism and cryptorchidism. The pack contains one vial with a solvent ampoule. Prescription medicine (Rx): use only as directed by a registered medical practitioner. Please confirm pack size, batch expiry and current price with our team before ordering.</p>
          </div>
          <a href={"https://wa.me/919643501258?text=" + message} target="_blank" rel="noopener noreferrer"
            aria-label="Send inquiry for Eutrig-HP 2000 IU on WhatsApp"
            className="mx-auto mt-5 block w-fit rounded-xl bg-brand px-10 py-3.5 text-center text-sm font-semibold text-white transition-colors hover:bg-wine">
            Send Inquiry
          </a>
        </div>
      </article>
    </section>
  );
}
