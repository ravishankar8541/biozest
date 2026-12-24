import Image from "next/image";

const questions = [
  {
    question: "Which medicines does BioZest supply?",
    answer: "We supply oncology medicines, antibiotics and infusion products such as human albumin solutions. Our range includes tablets, capsules and injections.",
  },
  {
    question: "How can I check availability and get a quote?",
    answer: "Use the enquiry form below to share the medicine name, strength, dosage form, quantity and delivery location. If you need a particular brand or pack size, include that too.",
  },
  {
    question: "Can BioZest export medicines to my country?",
    answer: "We handle export enquiries from hospitals, distributors and importers. Send us the product details and destination country so we can check availability and discuss the documents needed for your shipment.",
  },
  {
    question: "What if my order needs refrigerated shipping?",
    answer: "Mention the product and its storage requirements in your enquiry. Our team can discuss packaging, transit times and cold chain arrangements for your destination before you order.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="mx-auto grid max-w-[1320px] scroll-mt-32 items-center gap-10 px-5 pt-16 text-wine lg:grid-cols-[.9fr_1.1fr] lg:gap-16 lg:pt-24">
      <div className="relative mx-auto aspect-[.94] w-full max-w-[540px]">
        <div className="absolute inset-x-[5%] bottom-0 aspect-square rounded-full bg-linear-to-br from-[#fff3f1] to-[#f0c8cb] ring-1 ring-brand/10" />
        <Image src="/images/faq-pharmacist.webp" width={1122} height={1402} alt=""
          sizes="(max-width: 540px) 80vw, 430px"
          className="absolute right-[7%] bottom-0 h-[94%] w-auto [mask-image:linear-gradient(black_92%,transparent)]" />
        <div aria-hidden="true" className="absolute top-[6%] right-[4%] rounded-[2rem] rounded-bl-sm bg-linear-to-br from-berry to-brand px-6 py-3 text-xl font-semibold text-white shadow-lg sm:text-3xl">FAQ</div>
        <a href="tel:+919999501258" className="group absolute bottom-[5%] left-0 rounded-2xl border border-brand/10 bg-white p-4 shadow-[0_14px_44px_#4509181f] sm:p-7">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="mb-3 size-8 text-brand">
            <path d="M21 11a9 9 0 0 1-13 8l-5 2 1.5-5A9 9 0 1 1 21 11Z" />
            <path d="M9.5 8.5a2.5 2.5 0 1 1 4 2c-1 .7-1.5 1-1.5 2M12 15.5v.1" />
          </svg>
          <span className="block text-sm font-medium">Still have questions?</span>
          <strong className="mt-1 block text-lg text-brand underline-offset-4 group-hover:underline sm:text-2xl">99995 01258</strong>
        </a>
      </div>
      <div>
        <p className="inline-flex items-center gap-2 rounded-full bg-tint px-4 py-2 text-sm font-medium text-brand">
          <span className="size-2 rounded-full bg-berry" />Frequently Asked Questions
        </p>
        <h2 id="faq-title" className="mt-5 mb-8 text-[clamp(34px,3.6vw,54px)] leading-[1.1] font-semibold tracking-tight">
          Medicine supply and <em className="block font-serif font-normal text-brand">export enquiries</em>
        </h2>
        <div className="space-y-4">
          {questions.map(({ question, answer }, index) => (
            <details key={question} name="biozest-faq" open={index === 0}
              className="group rounded-2xl border border-brand/10 bg-white open:border-brand/25 open:shadow-[0_8px_28px_#500d190a]">
              <summary className="flex cursor-pointer list-none items-center gap-3 rounded-2xl px-4 py-5 font-semibold hover:text-brand focus-visible:outline-brand sm:px-6 sm:text-lg [&::-webkit-details-marker]:hidden">
                <span className="text-sm text-berry">0{index + 1}</span>
                {question}
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                  className="ml-auto size-7 shrink-0 rounded-full bg-linear-to-br from-berry to-brand p-1 text-white group-open:rotate-180 motion-safe:transition-transform">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </summary>
              <p className="mx-4 border-t border-brand/10 py-5 leading-relaxed text-muted sm:mx-6">
                {answer}{index === 1 && <a href="#contact" className="mt-3 block font-semibold text-brand underline underline-offset-4">Send an enquiry</a>}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
