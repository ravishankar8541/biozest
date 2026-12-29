"use client";

import ProductMenu from "./ProductMenu";
import NavSearch from "./NavSearch";
import type { ProductGroup } from "../products/data";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type MenuItem = { label: string; href: string; children?: MenuItem[] };

const buildMenu = (): MenuItem[] => [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Our Products",
    href: "/products",
    children: [],
  },
  { label: "Molecules", href: "/molecules" },
  { label: "Services", href: "/services" },
  { label: "Certificates", href: "/certificates" },
  { label: "Corporate Gallery", href: "/corporate-gallery" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact" },
];

function Items({ items, groups }: { items: MenuItem[]; groups: ProductGroup[] }) {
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
          {item.children && <ProductMenu groups={groups} visible={expanded === item.label} />}
        </li>
      ))}
    </ul>
  );
}

export default function NavbarClient({ groups, logo }: { groups: ProductGroup[]; logo: string }) {
  const menu = buildMenu();
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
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
    // Set on the DOM directly: a state update renders a frame or more late,
    // which shows as a gap under the header after a fast scroll to the top.
    function onScroll() {
      // Must stay above the height the header loses (36px), or a gap shows under it.
      if (header.current) header.current.dataset.scrolled = String(window.scrollY > 96);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="main-header" ref={header}>
      <nav className="nav-container">
        <Link href="/" className="nav-brand" onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} alt="BioZest Healthcare Pvt. Ltd." />
        </Link>

        <div
          id="primary-menu"
          className={`nav-menu${open ? " is-open" : ""}`}
          onClick={(event) => {
            if (event.target instanceof Element && event.target.closest("a")) setOpen(false);
          }}
        >
          <NavSearch onSearch={() => setOpen(false)} />
          <Items key={String(open)} items={menu} groups={groups} />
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
