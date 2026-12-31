"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition, type ReactNode } from "react";
import { moleculesPath } from "@/lib/urls";

export default function SearchForm({ query, className, children }: {
  query: string; className: string; children: ReactNode;
}) {
  const router = useRouter();
  const [value, setValue] = useState(query);
  const [pending, startTransition] = useTransition();
  function search(text: string) {
    const q = text.trim();
    startTransition(() => router.push(moleculesPath("", q === "." || q === ".." ? "" : q), { scroll: false }));
  }
  return (
    <form action="/molecules" role="search" className={className} aria-busy={pending}
      onSubmit={event => { event.preventDefault(); search(value); }}>
      {children}
      <input type="search" name="q" autoComplete="off" value={value}
        placeholder="Search products or molecules" aria-label="Search products, molecules or strength"
        onChange={event => {
          const next = event.target.value;
          setValue(next);
          if (!next && query) search("");
        }} />
      <button type="submit" disabled={pending}>{pending ? "Searching…" : "Search"}</button>
    </form>
  );
}
