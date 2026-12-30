import Link from "next/link";
import Image from "next/image";
import type { Doc } from "@/lib/data";
import { waHref } from "@/lib/contact";

export const readTime = (b: Doc) => Math.max(1, Math.round(String(b.body ?? "").split(/\s+/).length / 200)) + " min read";

export function Cover({ blog, className = "", sizes = "(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw" }: { blog: Doc; className?: string; sizes?: string }) {
  return blog.image
    ? <Image src={String(blog.image)} alt={String(blog.title)} width={1200} height={800} sizes={sizes} className={"aspect-3/2 w-full object-cover " + className} />
    : <div aria-hidden="true" className={"grid aspect-3/2 w-full place-items-center bg-linear-to-br from-wine to-brand text-sm font-semibold tracking-wide text-white/80 " + className}>BioZest</div>;
}

export function MedicineCta({ phone }: { phone: string }) {
  return (
    <aside className="rounded-3xl bg-linear-to-br from-wine to-brand p-7 text-white sm:p-9">
      <h2 className="text-2xl font-semibold">Looking for a medicine?</h2>
      <p className="mt-2 text-white/85">Share your prescription with our team to check availability and price.</p>
      <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold">
        <Link href="/contact" className="rounded-full bg-white px-6 py-3 text-wine">Send enquiry</Link>
        <a href={waHref(phone)} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/60 px-6 py-3">WhatsApp us</a>
      </div>
    </aside>
  );
}
