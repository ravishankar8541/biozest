"use client";
import Link from "next/link";
import { useState } from "react";
import type { Doc } from "@/lib/data";
import { Cover, readTime } from "./shared";

export default function BlogList({ blogs }: { blogs: Doc[] }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const categories = ["All", ...new Set(blogs.map(b => String(b.category ?? "")).filter(Boolean))];
  const q = query.trim().toLowerCase();
  const shown = blogs.filter(b => (category === "All" || b.category === category)
    && (!q || `${b.title} ${b.excerpt} ${b.body}`.toLowerCase().includes(q)));
  const meta = (b: Doc) => (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
      {b.category ? <span className="rounded-full bg-[#f7e7e9] px-3 py-1 text-xs font-semibold text-brand">{String(b.category)}</span> : null}
      <span>{String(b.date ?? "")}</span><span>{readTime(b)}</span>
    </p>
  );
  const card = "group overflow-hidden rounded-3xl border border-line bg-white shadow-[0_12px_36px_#35080b0d] transition hover:-translate-y-1 hover:shadow-[0_18px_44px_#35080b1f]";

  return (
    <>
      <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* one row on every screen, as on desktop; on phones long names take two lines */}
        <div className="flex flex-wrap gap-2 max-sm:flex-nowrap max-sm:gap-1 max-sm:overflow-x-auto">
          {categories.map(c => (
            <button key={c} type="button" aria-pressed={c === category} onClick={() => setCategory(c)}
              className={"rounded-full border px-4 py-2 text-sm font-semibold max-sm:flex-auto max-sm:px-1.5 max-sm:first:min-w-10 max-sm:text-[clamp(9px,2.7vw,12px)] max-sm:leading-tight " + (c === category ? "border-brand bg-brand text-white" : "border-line bg-white hover:border-brand")}>{c}</button>
          ))}
        </div>
        <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search articles..." aria-label="Search articles"
          className="w-full rounded-full border border-line bg-white px-5 py-3 text-sm outline-none focus:border-brand lg:w-72" />
      </div>

      <ul className="mt-8 flex flex-wrap justify-center gap-8">
        {shown.map(b => (
          <li key={b.id} className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc((100%-4rem)/3)]">
            <Link href={`/blogs/${b.slug}`} className={card + " flex h-full flex-col"}>
              <Cover blog={b} />
              <div className="flex flex-1 flex-col p-6">
                {meta(b)}
                <h2 className="mt-3 text-xl font-semibold leading-snug">{String(b.title)}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{String(b.excerpt ?? "")}</p>
                <span className="mt-auto pt-4 font-semibold text-brand">Read article →</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      {shown.length === 0 && <p role="status" className="mt-8 text-center text-muted">No articles match your search.</p>}
    </>
  );
}
