"use client";

import { usePathname } from "next/navigation";
import { Suspense, type ReactNode } from "react";

// The public footer, preloader and cursor are not wanted inside the admin panel.
// Suspense: on pages like /molecules/a the address is only known at request time.
export default function HideOnAdmin({ children }: { children: ReactNode }) {
  return <Suspense fallback={null}><PublicOnly>{children}</PublicOnly></Suspense>;
}

function PublicOnly({ children }: { children: ReactNode }) {
  return usePathname().startsWith("/admin") ? null : children;
}
