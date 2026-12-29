"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { moleculesPath } from "@/lib/urls";

export default function SearchForm({ letter, className, children }: { letter: string; className: string; children: ReactNode }) {
  const router = useRouter();
  return (
    <form action="/molecules" role="search" className={className}
      onSubmit={e => {
        e.preventDefault();
        const q = String(new FormData(e.currentTarget).get("q") ?? "").trim();
        router.push(moleculesPath(letter, q === "." || q === ".." ? "" : q), { scroll: false });
      }}>
      {letter && <input type="hidden" name="alpha" value={letter} />}
      {children}
    </form>
  );
}
