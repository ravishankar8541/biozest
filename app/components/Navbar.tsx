"use client";

import ProductMenu from "./ProductMenu";
import { categories, categoryHref } from "../products/data";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type MenuItem = { label: string; href: string; children?: MenuItem[] };

const menu: MenuItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Molecules", href: "/molecules" },
  { label: "Patient Assistance Programs", href: "/patient-assistance-programs" },
  {
    label: "Our Products",
    href: "/products",
    children: categories.map(c => ({ label: c.label, href: categoryHref(c.slug) })),
  },
  { label: "Services", href: "/services" },
  { label: "Certificates", href: "/certificates" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact" },
];

function Items({ items }: { items: MenuItem[] }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  return (
    <ul className="nav-list">
      {items.map((item) => (
        <li
          key={item.label}
          onMouseEnter={() => {
            if (item.children && window.matchMedia("(min-width: 1360px) and (hover: hover)").matches) setExpanded(item.label);
          }}
          onMouseLeave={event => {
            if (event.currentTarget.contains(document.activeElement)) return;
            if (window.matchMedia("(min-width: 1360px) and (hover: hover)").matches) setExpanded(null);
          }}
          onBlur={event => {
            if (window.innerWidth >= 1360 && !event.currentTarget.contains(event.relatedTarget)) setExpanded(null);
          }}
          onKeyDown={event => {
            if (item.children && event.key === "Escape" && expanded === item.label) {
              event.stopPropagation();
              setExpanded(null);
              event.currentTarget.querySelector("button")?.focus();
            }
          }}
          className={`nav-item${item.children ? " has-sub" : ""}`}
        >
          {item.children ? (
            <button type="button" className="nav-link" aria-controls="product-menu" aria-expanded={expanded === item.label}
              onClick={event => {
                if (event.detail && window.matchMedia("(min-width: 1360px) and (hover: hover)").matches) setExpanded(item.label);
                else setExpanded(expanded === item.label ? null : item.label);
              }}>
              {item.label}
            </button>
          ) : (
            <Link href={item.href} className="nav-link">{item.label}</Link>
          )}
          {item.children && <ProductMenu visible={expanded === item.label} />}
        </li>
      ))}
    </ul>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 1360px)");
    function close() { setOpen(false); }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close();
        toggle.current?.focus();
      }
    }
    function outside(event: PointerEvent) {
      if (event.target instanceof Element && !event.target.closest(".main-header")) close();
    }
    desktop.addEventListener("change", close);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", outside);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 32);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="main-header" data-scrolled={scrolled}>
      <nav className="nav-container">
        <Link href="/" className="nav-brand" onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/biozest-logo-new.png" alt="BioZest Healthcare Pvt. Ltd." />
        </Link>

        <div
          id="primary-menu"
          className={`nav-menu${open ? " is-open" : ""}`}
          onClick={(event) => {
            if (event.target instanceof Element && event.target.closest("a")) setOpen(false);
          }}
        >
          <form className="nav-search" action="/search" role="search">
            <svg className="nav-search-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input type="search" name="q" placeholder="Search medicines, molecules…" aria-label="Search" autoComplete="off" />
            <button type="submit" aria-label="Search">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>
          <Items key={String(open)} items={menu} />
        </div>

        <button
          type="button"
          className="nav-toggle"
          ref={toggle}
          aria-controls="primary-menu"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>
    </header>
  );
}
