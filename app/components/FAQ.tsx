import Image from "next/image";

import { getFaqs, getSection, getSettings } from "@/lib/data";
import { localPhone, telHref } from "@/lib/contact";
import { externalImage } from "@/lib/media";

export default async function FAQ() {
  const [c, { phone1 }] = await Promise.all([getSection("faq"), getSettings()]);
  const questions = (await getFaqs()).map(q => ({ question: String(q.question), answer: String(q.answer) }));
  return (
    <section id="faq" aria-labelledby="faq-title" className="mx-auto grid max-w-[var(--page-width)] scroll-mt-32 items-center gap-10 px-5 pt-16 text-wine lg:grid-cols-[.9fr_1.1fr] max-sm:gap-6 max-sm:pt-8 lg:gap-16 lg:pt-24">
      <div className="relative mx-auto aspect-[.94] w-full max-w-[540px] max-sm:max-w-[250px]">
        <div className="absolute inset-x-[5%] bottom-0 aspect-square rounded-full bg-linear-to-br from-[#fff3f1] to-[#f0c8cb] ring-1 ring-brand/10" />
        <Image src={c.image} unoptimized={externalImage(c.image)} width={1122} height={1402} alt=""
          sizes="(max-width: 540px) 80vw, 430px"
          className="absolute right-[7%] bottom-0 h-[94%] w-auto [mask-image:linear-gradient(black_92%,transparent)]" />
        <div aria-hidden="true" className="absolute top-[6%] right-[4%] rounded-[2rem] rounded-bl-sm bg-linear-to-br from-berry to-brand px-6 py-3 text-xl font-semibold text-white shadow-lg max-sm:px-4 max-sm:py-2 max-sm:text-sm sm:text-3xl">{c.badge}</div>
        <a href={telHref(phone1)} className="group absolute bottom-[5%] left-0 rounded-2xl border border-brand/10 bg-white p-4 shadow-[0_14px_44px_#4509181f] max-sm:rounded-xl max-sm:p-2.5 sm:p-7">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="mb-3 size-8 text-brand max-sm:mb-1 max-sm:size-5">
            <path d="M21 11a9 9 0 0 1-13 8l-5 2 1.5-5A9 9 0 1 1 21 11Z" />
            <path d="M9.5 8.5a2.5 2.5 0 1 1 4 2c-1 .7-1.5 1-1.5 2M12 15.5v.1" />
          </svg>
          <span className="block text-sm font-medium max-sm:text-xs">{c.helpText}</span>
          <strong className="mt-1 block text-lg text-brand underline-offset-4 group-hover:underline max-sm:mt-0 max-sm:text-sm sm:text-2xl">{localPhone(phone1)}</strong>
        </a>
      </div>
      <div>
        <p className="inline-flex items-center gap-2 rounded-full bg-tint px-4 py-2 text-sm font-medium text-brand max-sm:px-3 max-sm:py-1.5 max-sm:text-xs">
          <span className="size-2 rounded-full bg-berry" />{c.pill}
        </p>
        <h2 id="faq-title" className="mt-5 mb-8 max-sm:mt-3 max-sm:mb-4 max-sm:text-2xl text-[clamp(34px,3.6vw,54px)] leading-[1.1] font-semibold tracking-tight">
          {c.title} <em className="block font-serif font-normal text-brand">{c.titleAccent}</em>
        </h2>
        <div className="space-y-4 max-sm:space-y-2">
          {questions.map(({ question, answer }, index) => (
            <details key={question} name="biozest-faq" open={index === 0}
              className="group rounded-2xl max-sm:rounded-xl border border-brand/10 bg-white open:border-brand/25 open:shadow-[0_8px_28px_#500d190a]">
              <summary className="flex cursor-pointer list-none items-center gap-3 rounded-2xl px-4 py-5 font-semibold max-sm:gap-2 max-sm:px-3 max-sm:py-3 max-sm:text-sm hover:text-brand focus-visible:outline-brand sm:px-6 sm:text-lg [&::-webkit-details-marker]:hidden">
                <span className="text-sm text-berry max-sm:text-xs">{String(index + 1).padStart(2, "0")}</span>
                {question}
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                  className="ml-auto size-7 max-sm:size-5 shrink-0 rounded-full bg-linear-to-br from-berry to-brand p-1 text-white group-open:rotate-180 motion-safe:transition-transform">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </summary>
              <p className="mx-4 border-t border-brand/10 py-5 leading-relaxed text-muted max-sm:mx-3 max-sm:py-3 max-sm:text-[13px] sm:mx-6">
                {answer}{index === 1 && <a href="#contact" className="mt-3 block font-semibold text-brand underline underline-offset-4">Send an enquiry</a>}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
