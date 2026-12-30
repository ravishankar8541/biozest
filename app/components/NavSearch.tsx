"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { searchPath } from "@/lib/urls";

type Suggestion = { text: string; type: string };

export default function NavSearch({ onSearch, catalogueClass }: { onSearch?: () => void; catalogueClass?: string }) {
  const listId = useId();
  const router = useRouter();
  const box = useRef<HTMLFormElement>(null);
  const [q, setQ] = useState("");
  const [items, setItems] = useState<Suggestion[]>([]);
  const [show, setShow] = useState(false);
  const [active, setActive] = useState(-1);
  const list = show ? items : [];

  useEffect(() => {
    if (q.trim().length < 2) return;
    const abort = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const res = await fetch("/api/search?q=" + encodeURIComponent(q.trim()), { signal: abort.signal });
        if (res.ok) setItems(await res.json());
      } catch { /* typing went on, or offline */ }
    }, 250);
    return () => { clearTimeout(timer); abort.abort(); };
  }, [q]);

  function go(text: string) {
    const term = text.trim();
    setShow(false);
    setQ("");
    setItems([]);
    onSearch?.();
    router.push(searchPath(term === "." || term === ".." ? "" : term));
  }

  return (
    <form ref={box} className={catalogueClass ?? "nav-search"} autoComplete="off" aria-label={catalogueClass ? "Product catalogue" : "Site search"} action="/search" role="search"
      onSubmit={e => { e.preventDefault(); go(list[active]?.text ?? q); }}
      onBlur={e => { if (!box.current?.contains(e.relatedTarget)) setShow(false); }}>
      <svg className="nav-search-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input type="search" name="q" required={!!catalogueClass} pattern={catalogueClass ? ".*\\S.*" : undefined} enterKeyHint="search" value={q} placeholder={catalogueClass ? "Search medicines or molecules" : "Search medicines, molecules…"} aria-label="Search" autoComplete="off"
        role="combobox" aria-expanded={list.length > 0} aria-controls={list.length ? listId : undefined} aria-autocomplete="list"
        aria-activedescendant={list[active] ? listId + "-" + active : undefined}
        onChange={e => {
          setQ(e.target.value);
          setItems([]);
          setActive(-1);
          setShow(e.target.value.trim().length >= 2);
        }}
        onFocus={() => setShow(q.trim().length >= 2)}
        onKeyDown={e => {
          if (!list.length) return;
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            const step = e.key === "ArrowDown" ? 1 : -1;
            setActive(i => (i < 0 && step < 0 ? list.length - 1 : (i + step + list.length) % list.length));
          } else if (e.key === "Escape") {
            e.preventDefault();
            e.stopPropagation();
            setShow(false);
          }
        }} />
      <button type="submit" aria-label="Search">
        {catalogueClass && <span>Search</span>}
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </button>
      {list.length > 0 && (
        <ul id={listId} role="listbox" className="nav-suggestions">
          {list.map((s, i) => (
            <li key={s.type + s.text} id={listId + "-" + i} role="option" aria-selected={i === active}
              onMouseDown={e => e.preventDefault()} onMouseEnter={() => setActive(i)} onClick={() => go(s.text)}>
              <span>{s.text}</span><small>{s.type}</small>
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}
