"use client";

import { bulkColumns, parseProductRows } from "@/lib/bulkProducts";
import { buildProductRoutes } from "@/lib/catalogueRoutes";
import { autoFields } from "@/lib/productContent";
import { applyDiscount, productDiscount } from "@/lib/productPrice";
import { createContext, useContext, Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { productFields, collections, divisionOf, groupOptions, homeSectionList, mainCategory, mainDivision, singletons, withSlugs, type CollectionDef, type Field, type SingletonDef } from "@/lib/schema";

type Row = Record<string, unknown> & { id?: string };
type Option = { value: string; label: string; group?: string };

const inputCls = "w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 outline-none focus:border-[#751b26] focus:ring-2 focus:ring-[#751b26]/15";
const btn = "rounded-lg px-4 py-2 text-sm font-semibold transition disabled:opacity-50";
const primary = `${btn} bg-[#751b26] text-white hover:bg-[#5a121b]`;
const ghost = `${btn} border border-neutral-300 bg-white text-neutral-800 hover:bg-neutral-100`;
const danger = `${btn} border border-red-200 bg-white text-red-700 hover:bg-red-50`;

async function api(url: string, method = "GET", body?: unknown) {
  const res = await fetch(url, { method, headers: body ? { "Content-Type": "application/json" } : undefined, body: body ? JSON.stringify(body) : undefined });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Something went wrong");
  return data;
}

async function uploadToCloudinary(file: File): Promise<string> {
  const s = await api("/api/admin/sign", "POST");
  const fd = new FormData();
  fd.append("file", file);
  fd.append("api_key", s.apiKey);
  fd.append("timestamp", String(s.timestamp));
  fd.append("signature", s.signature);
  fd.append("folder", s.folder);
  const res = await fetch(`https://api.cloudinary.com/v1_1/${s.cloudName}/auto/upload`, { method: "POST", body: fd });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error?.message || "Upload failed");
  return json.secure_url as string;
}

const groupHeading = "border-b-2 border-[#751b26]/20 pb-1.5 pt-3 text-base font-bold text-[#751b26]";

/* ---------- categories and divisions ---------- */

const divisionName = (slug: unknown) => groupOptions.find(g => g.value === slug)?.label;

// what to store when a whole division is picked for a product
const mainValue = (division: string, categories: Option[]) =>
  categories.some(c => c.value === mainCategory(division)) ? mainCategory(division) : "main:" + division;

const selectedDivision = (value: string, categories: Option[]) =>
  value.startsWith("div:") ? value.slice(4)
    : mainDivision(value) || categories.find(c => c.value === value)?.group || "";

function ProductCategorySelect({ categories, value, onChange, filter = false }: {
  categories: Option[]; value: string; onChange: (value: string) => void; filter?: boolean;
}) {
  const division = selectedDivision(value, categories);
  const direct = (slug: string) => filter ? "div:" + slug : mainValue(slug, categories);
  return (
    <select aria-label={filter ? "Filter by division" : "Category"} className={filter ? inputCls + " max-w-64" : inputCls}
      value={division} onChange={e => onChange(e.target.value ? direct(e.target.value) : "")}>
      {!filter && <option value="">Choose a division</option>}
      {groupOptions.map(g => <option key={g.value} value={g.value}>{g.label}</option>)}
      {filter && <option value="">All Products</option>}
    </select>
  );
}

// `filter` is empty, a category address, or "div:…" for a whole division.
const inFilter = (r: Row, filter: string, categories: Option[]) => !filter || (filter.startsWith("div:")
  ? categories.find(c => c.value === r.category)?.group === filter.slice(4)
  : r.category === filter);

/* ---------- product page summary cards ---------- */

// Found the same way as on app/products/[slug]/[product]/page.tsx. An empty card says "On enquiry" there.
const summaryCards: [string, RegExp][] = [
  ["Price", /price|^m\.?r\.?p\.?$/i],
  ["Strength", /^strength$/i],
  ["Pack size", /^pack( size)?$|packag/i],
  ["Manufacturer", /^(manufacturer|manufactured by|manufacturer name)$/i],
  ["Active ingredient", /composition|salt|molecule|generic/i],
];
function DiscountControls({ product, update }: { product: Row; update: (changes: Row) => void }) {
  const [draft, setDraft] = useState("");
  const specs = (product.specs ?? []) as string[][];
  const mrp = String(product.mrp ?? "").trim() || specs.find(([k]) => /^m\.?r\.?p\.?$/i.test(k))?.[1] || "";
  const discount = productDiscount(specs, mrp);
  const result = /^\d{1,2}(?:\.\d{1,2})?$/.test(draft) ? applyDiscount(specs, mrp, Number(draft)) : null;
  return <div className="space-y-2 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-950">
    <div aria-live="polite"><strong>Current discount {discount}%</strong> &middot; Calculated from MRP and selling price</div>
    <label className="flex items-center gap-2">
      <input type="checkbox" checked={!product.hideDiscount} onChange={e => update({ hideDiscount: !e.target.checked })} />
      Show discount percentage on product cards and details
    </label>
    <div className="flex flex-wrap items-end gap-2">
      <label className="w-36">Set discount (%)
        <input className={inputCls} inputMode="decimal" placeholder="0 to 99.99" value={draft}
          onChange={e => setDraft(e.target.value)} onKeyDown={e => { if (e.key === "Enter") e.preventDefault(); }} />
      </label>
      <button type="button" className={ghost} disabled={!result} onClick={() => {
        if (result) { update({ specs: result.specs }); setDraft(""); }
      }}>Apply to selling price</button>
    </div>
    <p aria-live="polite">{draft ? result ? "New selling price " + result.price + ". Apply, then save the product."
      : "Check the MRP, matching price units and percentage (0 to 99.99)." : "Changing visibility keeps both prices unchanged."}</p>
  </div>;
}

function emptyCards(product: Row) {
  const specs = Array.isArray(product.specs) ? (product.specs as string[][]) : [];
  const missing = summaryCards
    .filter(([name, pattern]) => !(name === "Price" && product.mrp) && !specs.some(([label, value]) => value?.trim() && pattern.test(label.trim())))
    .map(([name]) => name);
  if (!product.category) missing.push("Category");
  return missing;
}

/* ---------- automatic product text ---------- */

const isAuto = (name: string) => (autoFields as readonly string[]).includes(name);
const blank = (v: unknown) => Array.isArray(v) ? v.length === 0 : !String(v ?? "").trim();
const touchedIn = (row: Row) => (row._touched as string[] | undefined) ?? [];
const groupId = (name: string) => "part-" + name.toLowerCase().replace(/[^a-z]+/g, "-");

// A box the admin has not typed in shows the automatic value; only real changes are saved.
function productBody(row: Row, auto: Row) {
  const body: Row = { ...row };
  for (const name of touchedIn(row)) {
    if (name === "faqs") body.faqsOnly = true;
    else if (JSON.stringify(body[name]) === JSON.stringify(auto[name])) body[name] = Array.isArray(body[name]) ? [] : "";
  }
  return body;
}

/* ---------- field inputs ---------- */

function ImageField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const isVideo = /\.(mp4|webm|mov)(\?|$)/i.test(value);
  async function pick(file?: File) {
    if (!file) return;
    setBusy(true); setErr("");
    try { onChange(await uploadToCloudinary(file)); } catch (e) { setErr((e as Error).message); }
    setBusy(false);
  }
  return (
    <div className="space-y-2">
      {value && (isVideo
        ? <video src={value} className="h-32 rounded-lg border bg-neutral-100" muted controls />
        // eslint-disable-next-line @next/next/no-img-element
        : <img src={value} alt="" className="h-32 rounded-lg border bg-[repeating-conic-gradient(#eee_0_25%,#fff_0_50%)] bg-[length:16px_16px] object-contain" />)}
      <div className="flex flex-wrap items-center gap-2">
        <label className={`${ghost} cursor-pointer`}>
          {busy ? "Uploading…" : value ? "Change file" : "Upload file"}
          <input type="file" accept="image/*,video/*" className="hidden" disabled={busy} onChange={e => pick(e.target.files?.[0])} />
        </label>
        {value && <button type="button" className={danger} onClick={() => onChange("")}>Remove</button>}
      </div>
      <input className={inputCls} placeholder="…or paste a file link" value={value} onChange={e => onChange(e.target.value)} />
      {err && <p className="text-sm text-red-600">{err}</p>}
    </div>
  );
}

const UploadStatus = createContext<(pending: boolean) => void>(() => {});

function ImagesField({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const list = value ?? [];
  const [busy, setBusy] = useState<number | null>(null);
  const [err, setErr] = useState("");
  const [link, setLink] = useState("");
  const MAX = 8;
  const reportUpload = useContext(UploadStatus);

  async function upload(file: File, at?: number) {
    reportUpload(true);
    setBusy(at ?? list.length); setErr("");
    try {
      const url = await uploadToCloudinary(file);
      onChange(at === undefined ? [...list, url] : list.map((x, i) => (i === at ? url : x)));
    } catch (e) { setErr((e as Error).message); }
    setBusy(null);
    reportUpload(false);
  }
  async function addMany(files: FileList | null) {
    if (!files) return;
    reportUpload(true);
    let next = [...list];
    setErr("");
    for (const f of Array.from(files).slice(0, MAX - list.length)) {
      setBusy(next.length);
      try { next = [...next, await uploadToCloudinary(f)]; onChange(next); } catch (e) { setErr((e as Error).message); break; }
    }
    setBusy(null);
    reportUpload(false);
  }
  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= list.length) return;
    const n = [...list]; [n[i], n[j]] = [n[j], n[i]]; onChange(n);
  };

  return (
    <fieldset disabled={busy !== null} className="space-y-3">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {list.map((src, i) => (
          <div key={i} className="rounded-xl border border-neutral-200 bg-neutral-50 p-2">
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="aspect-square w-full rounded-lg bg-[repeating-conic-gradient(#eee_0_25%,#fff_0_50%)] bg-[length:14px_14px] object-contain" />
              <span className="absolute left-1.5 top-1.5 rounded-md bg-black/65 px-1.5 py-0.5 text-[11px] font-semibold text-white">{i === 0 ? "Main" : i + 1}</span>
              {busy === i && <span className="absolute inset-0 grid place-items-center rounded-lg bg-white/70 text-xs font-semibold">Uploading…</span>}
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <button type="button" className="rounded-md border bg-white px-2 py-1 text-xs disabled:opacity-30" disabled={i === 0} onClick={() => move(i, -1)} aria-label="Move earlier">◀</button>
              <button type="button" className="rounded-md border bg-white px-2 py-1 text-xs disabled:opacity-30" disabled={i === list.length - 1} onClick={() => move(i, 1)} aria-label="Move later">▶</button>
              <label className="ml-auto cursor-pointer rounded-md border bg-white px-2 py-1 text-xs font-semibold hover:bg-neutral-100">
                Change<input type="file" accept="image/*" className="hidden" onChange={e => { const f = e.target.files?.[0]; if (f) upload(f, i); e.target.value = ""; }} />
              </label>
              <button type="button" className="rounded-md border border-red-200 bg-white px-2 py-1 text-xs font-semibold text-red-700 hover:bg-red-50" onClick={() => onChange(list.filter((_, j) => j !== i))}>Delete</button>
            </div>
          </div>
        ))}
        {list.length < MAX && (
          <label className="grid min-h-40 cursor-pointer place-items-center rounded-xl border-2 border-dashed border-neutral-300 p-3 text-center text-sm font-semibold text-neutral-600 hover:border-[#751b26] hover:text-[#751b26]">
            <span>{busy === list.length ? "Uploading…" : <>＋ Add picture<small className="mt-1 block font-normal text-neutral-400">{list.length} of {MAX} used</small></>}</span>
            <input type="file" accept="image/*" multiple className="hidden" onChange={e => { addMany(e.target.files); e.target.value = ""; }} />
          </label>
        )}
      </div>
      {list.length < MAX && (
        <div className="flex gap-2">
          <input className={inputCls} placeholder="…or paste a picture link" value={link} onChange={e => setLink(e.target.value)} />
          <button type="button" className={ghost} disabled={!link.trim()} onClick={() => { onChange([...list, link.trim()]); setLink(""); }}>Add</button>
        </div>
      )}
      {err && <p className="text-sm text-red-600">{err}</p>}
    </fieldset>
  );
}

function StringsField({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const list = value ?? [];
  return (
    <div className="space-y-2">
      {list.map((s, i) => (
        <div key={i} className="flex gap-2">
          <input className={inputCls} value={s} onChange={e => onChange(list.map((x, j) => (j === i ? e.target.value : x)))} />
          <button type="button" className={danger} onClick={() => onChange(list.filter((_, j) => j !== i))}>✕</button>
        </div>
      ))}
      <button type="button" className={ghost} onClick={() => onChange([...list, ""])}>+ Add</button>
    </div>
  );
}

function PriceEditor({ value, update }: { value: string; update: (value: string) => void }) {
  const parts = value.replace(/ \(Demo\)$/, "").match(/^(?:₹|rs\.?|inr)?\s*([\d,.]+)(?:\s*(?:\/|per\s+)\s*([a-z]+))?$/i);
  const [amount, setAmount] = useState(parts ? parts[1].replaceAll(",", "") : value);
  const [unit, setUnit] = useState(parts?.[2] ?? "");
  const save = (price: string, per: string) => {
    setAmount(price);
    setUnit(per);
    const next = price.trim() && per.trim() ? price.trim() + "/" + per.trim() : price.trim();
    update(next && price === amount && value.endsWith(" (Demo)") ? next + " (Demo)" : next);
  };
  return (
    <div className="grid grid-cols-2 gap-2 text-sm font-medium">
      <label className="grid gap-1">Price (₹){value.endsWith(" (Demo)") && " · Demo"}
        <input className={inputCls} inputMode="decimal" placeholder="5905" value={amount}
          onChange={e => save(e.target.value, unit)} />
      </label>
      <label className="grid gap-1">Price per
        <input className={inputCls} list="price-units" placeholder="Vial" value={unit}
          onChange={e => save(amount, e.target.value)} />
        <datalist id="price-units">
          {["Vial", "Bottle", "Strip", "Piece", "Pack", "Box", "Tube", "Syringe", "Tablet"].map(u => <option key={u} value={u} />)}
        </datalist>
      </label>
    </div>
  );
}

function SpecsField({ value, onChange, product }: { product: boolean; value: string[][]; onChange: (v: string[][]) => void }) {
  const list = value ?? [];
  const set = (i: number, k: 0 | 1, v: string) => onChange(list.map((r, j) => (j === i ? (k ? [r[0], v] : [v, r[1]]) : r)));
  return (
    <div className="space-y-2">
      {product && <div className="grid gap-3 sm:grid-cols-2">
        {productFields.map(([label, pattern]) => {
          const index = list.findIndex(([name]) => pattern.test(name.trim()));
          const update = (text: string) => {
            if (index < 0) onChange([...list, [label, text]]);
            else set(index, 1, text);
          };
          if (label === "Indicative price") {
            return <PriceEditor key={label} value={list[index]?.[1] ?? ""} update={update} />;
          }
          return (
            <label key={label} className="grid gap-1 text-sm font-medium">
              {index < 0 ? label : list[index][0]}
              {label === "Available schemes"
                ? <textarea className={inputCls} maxLength={1000} value={list[index]?.[1] ?? ""} onChange={e => update(e.target.value)} />
                : <input className={inputCls} maxLength={1000} value={list[index]?.[1] ?? ""} onChange={e => update(e.target.value)} />}
            </label>
          );
        })}
      </div>}
      {list.map((r, i) => product && productFields.some(([, pattern]) =>
        list.findIndex(([name]) => pattern.test(name.trim())) === i) ? null : (
        <div key={i} className="flex gap-2">
          <input className={`${inputCls} max-w-[16rem]`} placeholder="Label (e.g. Brand)" value={r[0]} onChange={e => set(i, 0, e.target.value)} />
          <input className={inputCls} placeholder="Value" value={r[1]} onChange={e => set(i, 1, e.target.value)} />
          <button type="button" className={danger} onClick={() => onChange(list.filter((_, j) => j !== i))}>✕</button>
        </div>
      ))}
      <button type="button" className={ghost} onClick={() => onChange([...list, ["", ""]])}>+ Add detail</button>
    </div>
  );
}

function ListField({ field, value, onChange, categories }: { field: Field; value: Row[]; onChange: (v: Row[]) => void; categories: Option[] }) {
  const list = value ?? [];
  return (
    <div className="space-y-3">
      <div className="grid gap-3 lg:grid-cols-2 xl:grid-cols-3">
      {list.map((item, i) => (
        <div key={i} className="space-y-3 rounded-xl border border-neutral-200 bg-neutral-50 p-4">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-neutral-500">
            <span>Item {i + 1}</span>
            <button type="button" className="text-red-600" onClick={() => onChange(list.filter((_, j) => j !== i))}>Remove</button>
          </div>
          {field.fields!.map(f => (
            <FieldRow key={f.name} field={f} value={item[f.name]} categories={categories}
              onChange={v => onChange(list.map((x, j) => (j === i ? { ...x, [f.name]: v } : x)))} />
          ))}
        </div>
      ))}
      </div>
      <button type="button" className={ghost} onClick={() => onChange([...list, {}])}>+ Add item</button>
    </div>
  );
}

function FieldRow({ field, value, onChange, categories, suggest }: { field: Field; value: unknown; onChange: (v: unknown) => void; categories: Option[]; suggest?: { items: Row[]; currentId?: string; onPick: (r: Row) => void } }) {
  const v = value ?? "";
  const [openSug, setOpenSug] = useState(false);
  let input;
  switch (field.type) {
    case "textarea": input = <textarea className={`${inputCls} ${field.name === "body" ? "min-h-112" : "min-h-28"}`} value={String(v)} onChange={e => onChange(e.target.value)} />; break;
    case "number": input = <input type="number" className={`${inputCls} max-w-40`} value={String(v)} onChange={e => onChange(e.target.value)} />; break;
    case "bool": input = (
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="size-4" checked={value === true} onChange={e => onChange(e.target.checked)} /> Yes</label>
    ); break;
    case "image": input = <ImageField value={String(v)} onChange={onChange} />; break;
    case "images": input = <ImagesField value={value as string[]} onChange={onChange} />; break;
    case "strings": input = <StringsField value={value as string[]} onChange={onChange} />; break;
    case "specs": input = <SpecsField product={field.name === "specs"} value={value as string[][]} onChange={onChange} />; break;
    case "list": input = <ListField field={field} value={value as Row[]} onChange={onChange} categories={categories} />; break;
    case "select": {
      input = field.optionsFrom === "categories" ? (
        <ProductCategorySelect categories={categories} value={String(v)} onChange={onChange} />
      ) : (
        <select className={inputCls} value={String(v)} onChange={e => onChange(e.target.value)}>
          <option value="">{field.name === "availability" ? "Available" : "Choose"}</option>
          {(field.options ?? []).map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      );
      break;
    }
    default: input = suggest ? (
      <div className="relative">
        <input className={inputCls} value={String(v)} autoComplete="off" onFocus={() => setOpenSug(true)} onBlur={() => setTimeout(() => setOpenSug(false), 150)} onChange={e => onChange(e.target.value)} />
        {openSug && suggest.items.length > 0 && (
          <ul className="absolute z-20 mt-1 max-h-64 w-full overflow-y-auto rounded-lg border bg-white py-1 shadow-xl">
            <li className="px-3 py-1 text-xs font-semibold uppercase tracking-wide text-neutral-400">Existing products — click to edit</li>
            {suggest.items.map(x => (
              <li key={String(x.id)}>
                <button type="button" onMouseDown={e => e.preventDefault()} onClick={() => { setOpenSug(false); suggest.onPick(x); }}
                  className={`block w-full truncate px-3 py-2 text-left text-sm hover:bg-neutral-100 ${String(x.id) === suggest.currentId ? "font-bold text-[#751b26]" : ""}`}>{String(x.name || "Untitled")}</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    ) : (
      <>
        <input className={inputCls} value={String(v)} list={field.options ? `options-${field.name}` : undefined} onChange={e => onChange(e.target.value)} />
        {field.options && <datalist id={`options-${field.name}`}>{field.options.map(o => <option key={o.value} value={o.value} />)}</datalist>}
      </>
    );
  }
  return (
    <div>
      <label className="mb-1 block text-sm font-semibold text-neutral-800">{field.label}</label>
      {input}
      {field.hint && <p className="mt-1 text-xs text-neutral-500">{field.hint}</p>}
    </div>
  );
}

function BulkProducts({ categories, existing, initial, onClose }: {
  categories: Option[]; existing: Row[]; initial: string; onClose: (saved: number) => void;
}) {
  const [category, setCategory] = useState(initial.startsWith("div:") ? mainValue(initial.slice(4), categories) : initial);
  const [drafts, setDrafts] = useState<Row[]>([]);
  const [paste, setPaste] = useState("");
  const [saved, setSaved] = useState<Row[]>([]);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const nextId = useRef(1);
  const locked = saving || uploading;
  const dirty = !!(drafts.length || paste.trim());
  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = true; };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function append(rows: Row[]) {
    if (rows.length + drafts.length > 100) {
      setError("Add up to 100 products at a time. Split the list into smaller batches.");
      return;
    }
    const added = rows.map(row => ({ ...row, id: String(nextId.current++) }));
    setDrafts(prev => [...prev, ...added]);
    setError("");
  }
  function importRows() {
    try {
      const rows = parseProductRows(paste);
      append(rows);
      if (rows.length + drafts.length <= 100) setPaste("");
    } catch (e) { setError((e as Error).message); }
  }
  function update(id: string | undefined, field: string, value: unknown) {
    setDrafts(prev => prev.map(row => row.id === id ? { ...row, [field]: value } : row));
    setError("");
  }

  const storedCategory = category.startsWith("main:") ? mainCategory(category.slice(5)) : category;
  const key = (r: Row) => String(r.name ?? "").trim().replace(/\s+/g, " ").toLowerCase();
  const known = new Set([...existing, ...saved].filter(r => r.category === storedCategory).map(key));
  const issues = drafts.map(row => {
    const name = key(row);
    if (!name) return "Product name required";
    if (known.has(name)) return "Duplicate name in this category. Include the strength or pack size.";
    known.add(name);
    return "";
  });

  async function saveAll() {
    if (locked || !category || !drafts.length || issues.some(Boolean) || paste.trim()) return;
    setError("");
    setSaving(true);
    try {
      for (const row of drafts) {
        const product = await api("/api/admin/c/products", "POST", { ...row, id: undefined, category });
        setSaved(prev => [...prev, product]);
        setDrafts(prev => prev.filter(d => d.id !== row.id));
      }
    } catch (e) {
      setError("Stopped at the first remaining row. " + (e as Error).message + " Check the list before retrying.");
    } finally { setSaving(false); }
  }

  const fields = collections.find(c => c.key === "products")!.fields.filter(f => !["name", "category"].includes(f.name) && !f.hidden);
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
      <section role="dialog" aria-modal="true" aria-label="Add multiple products" className="flex h-full w-full max-w-5xl flex-col bg-white text-neutral-900 shadow-xl">
        <header className="flex items-center justify-between border-b p-5">
          <h2 className="text-xl font-bold">Add multiple products</h2>
          <button className={ghost} disabled={locked} onClick={() => {
            if (!dirty || confirm("Discard the unsaved rows? Saved products will remain.")) onClose(saved.length);
          }}>{saved.length && !dirty ? "Done" : "Close"}</button>
        </header>
        <div className="flex-1 overflow-y-auto p-5">
          <fieldset disabled={locked} className="space-y-3">
            <legend className="mb-2 font-semibold">Category for this batch</legend>
            <ProductCategorySelect categories={categories} value={category} onChange={setCategory} />
            <div className="rounded-xl border border-rose-100 bg-rose-50/50 p-4">
              <label htmlFor="bulk-paste" className="font-semibold">Paste from Excel or enter one product name per line</label>
              <p className="my-2 text-sm text-neutral-600">Copy columns in this order. Only the name is required.</p>
              <p className="mb-2 text-xs font-semibold text-[#751b26]">{bulkColumns.join("  /  ")}</p>
              <textarea id="bulk-paste" rows={4} className={inputCls} value={paste} onChange={e => setPaste(e.target.value)} />
              <div className="mt-2 flex flex-wrap gap-2">
                <button className={primary} disabled={!paste.trim()} onClick={importRows}>Preview rows</button>
                <button className={ghost} onClick={() => append([{ name: "" }])}>+ Add row manually</button>
              </div>
            </div>
          </fieldset>
          <UploadStatus.Provider value={setUploading}>
            {drafts.map((row, index) => (
              <fieldset key={row.id} disabled={locked} className="mt-3 min-w-0 rounded-xl border p-4">
                <div className="flex items-center gap-2">
                  <span>{index + 1}.</span>
                  <input className={inputCls} aria-label={"Product name " + (index + 1)} placeholder="Product name" value={String(row.name)} onChange={e => update(row.id, "name", e.target.value)} />
                  <button className={danger} onClick={() => setDrafts(prev => prev.filter(d => d.id !== row.id))}>Remove</button>
                </div>
                {issues[index] && <p className="mt-1 text-sm text-red-700">{issues[index]}</p>}
                <p className="my-2 text-sm text-neutral-600">{[...((row.specs ?? []) as string[][]).filter(pair => pair[1]).map(pair => pair.join(": ")), row.mrp && "MRP " + row.mrp].filter(Boolean).join(" / ")}</p>
                <details>
                  <summary className="cursor-pointer text-sm font-semibold text-[#751b26]">Pictures, pricing and full product details</summary>
                  <div className="mt-4 space-y-4">{fields.map(f => (
                    <FieldRow key={f.name} field={f} categories={categories} value={row[f.name]} onChange={value => update(row.id, f.name, value)} />
                  ))}</div>
                </details>
              </fieldset>
            ))}
          </UploadStatus.Provider>
        </div>
        <footer className="border-t p-5">
          {error && <p role="alert" className="mb-2 text-sm text-red-700">{error}</p>}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p role="status" className="text-sm">{saved.length} saved &middot; {drafts.length} pending {paste.trim() ? " - Preview pasted rows first" : !category ? " - Choose a division" : issues.some(Boolean) ? " - Check highlighted rows" : ""}</p>
            <button className={primary} disabled={locked || !category || !drafts.length || issues.some(Boolean) || !!paste.trim()} onClick={saveAll}>
              {saving ? "Saving..." : uploading ? "Uploading..." : "Save all (" + drafts.length + ")"}
            </button>
          </div>
        </footer>
      </section>
    </div>
  );
}

/* ---------- collection manager ---------- */

function CollectionManager({ def, categories, reloadCategories, goProducts, initialCat = "", initialEdit = "" }: { def: CollectionDef; categories: Option[]; reloadCategories: () => void; goProducts?: (cat: string) => void; initialCat?: string; initialEdit?: string }) {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [editing, setEditing] = useState<Row | null>(null);
  const [priceRevision, setPriceRevision] = useState(0);
  const [isNew, setIsNew] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [q, setQ] = useState("");
  const [bulk, setBulk] = useState<string | null>(null);
  const [cat, setCat] = useState(initialCat);
  const [swCat, setSwCat] = useState<string | null>(null);
  const [swQ, setSwQ] = useState("");
  const opened = useRef(false);
  const [uploading, setUploading] = useState(false);
  const [changed, setChanged] = useState(false);
  const locked = busy || uploading;
  // what the website shows for the open product, to fill the boxes left empty
  const [auto, setAuto] = useState<{ id: string; values: Row } | null>(null);
  const openId = editing ? String(editing.id ?? "new") : "";
  const autoValues = auto && auto.id === openId ? auto.values : null;
  useEffect(() => {
    if (def.key !== "products" || !editing || !String(editing.name ?? "").trim()) return;
    let stale = false;
    const timer = setTimeout(() => {
      api("/api/admin/product-auto", "POST", editing)
        .then(values => { if (!stale) setAuto({ id: String(editing.id ?? "new"), values }); })
        .catch(e => { if (!stale) setErr("Could not load the automatic text. " + e.message); });
    }, auto?.id === String(editing.id ?? "new") ? 500 : 0);
    return () => { stale = true; clearTimeout(timer); };
    // `auto` only decides how long to wait
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editing, def.key]);

  function canLeave() {
    if (locked) return false;
    if (changed && !confirm("Discard unsaved changes?")) return false;
    setChanged(false);
    return true;
  }
  function closeEditor() {
    if (canLeave()) { setEditing(null); setSwCat(null); setSwQ(""); }
  }
  useEffect(() => {
    if (!editing) return;
    function warn(e: BeforeUnloadEvent) {
      if (changed || uploading) {
        e.preventDefault();
        e.returnValue = true;
      }
    }
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [editing, uploading, changed]);

  const load = useCallback(() => api(`/api/admin/c/${def.key}`).then((result: Row[]) => {
      setRows(result);
      setErr("");
      if (initialEdit && !opened.current) {
        opened.current = true;
        const r = result.find(x => x.id === initialEdit);
        if (r) setEditing({ ...r, ...(def.key === "products" && !(Array.isArray(r.images) && r.images.length) ? { images: r.image ? [r.image] : [] } : {}) });
        else setErr("Product not found. Select a product from the list.");
      }
  }).catch(e => setErr(e.message)), [def.key, initialEdit]);
  useEffect(() => { void load(); }, [load]);

  const shown = useMemo(() => (rows ?? []).filter(r => {
    if (!inFilter(r, cat, categories)) return false;
    return !q || JSON.stringify(r).toLowerCase().includes(q.toLowerCase());
  }), [rows, q, cat, categories]);

  // each saved product's address on the website
  const pageLinks = useMemo(() => {
    if (def.key !== "products") return new Map<string, string>();
    const divisions = new Map(categories.map(c => [c.value, { slug: c.group ?? "", label: divisionName(c.group) ?? "" }]));
    const list = withSlugs((rows ?? []).map(r => ({ id: String(r.id), name: String(r.name ?? ""), category: String(r.category ?? "") })));
    const { legacy } = buildProductRoutes(divisions, list);
    const links = new Map<string, string>();
    for (const r of list) {
      const route = legacy.get(r.category + "/" + r.slug);
      if (route) links.set(r.id, route.href);
    }
    return links;
  }, [rows, categories, def.key]);

  function startNew() {
    const blank: Row = {};
    def.fields.forEach(f => { blank[f.name] = f.type === "specs" || f.type === "strings" || f.type === "list" || f.type === "images" ? [] : f.type === "bool" ? f.name !== "hideDiscount" : ""; });
    if (cat) blank.category = cat.startsWith("div:") ? mainValue(cat.slice(4), categories) : cat;
    if (def.key === "blogs") blank.date = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
    setIsNew(true); setErr(""); setEditing(blank);
  }

  async function save() {
    if (!editing || locked) return;
    setBusy(true); setErr("");
    try {
      const body = autoValues ? productBody(editing, autoValues) : editing;
      if (isNew) await api(`/api/admin/c/${def.key}`, "POST", body);
      else await api(`/api/admin/c/${def.key}/${editing.id}`, "PUT", body);
      setChanged(false); setSwCat(null); setSwQ("");
      setEditing(null);
      await load();
      // saving a product straight into a division can add that division's category
      if (def.key === "categories" || def.key === "products") reloadCategories();
    } catch (e) { setErr((e as Error).message); }
    setBusy(false);
  }

  async function remove(r: Row) {
    if (!confirm(`Delete "${String(r[def.title] ?? "this item")}"? This cannot be undone.`)) return;
    try {
      await api(`/api/admin/c/${def.key}/${r.id}`, "DELETE");
      await load();
      if (def.key === "categories") reloadCategories();
    } catch (e) { alert((e as Error).message); } // e.g. a category that still has products; the list may be scrolled far down
  }

  function pickProduct(r: Row) {
    if (!editing) return;
    if (!isNew && r.id === editing.id) return;
    if (!canLeave()) return;
    setErr(""); setIsNew(false);
    setEditing({ ...r, ...(!(Array.isArray(r.images) && r.images.length) ? { images: r.image ? [r.image] : [] } : {}) });
  }

  const label = (name: string, v: unknown) => {
    if (name === "group") return divisionName(v) ?? String(v ?? "");
    if (name !== "category" || !categories.length) return String(v ?? "");
    if (mainDivision(v)) return divisionName(mainDivision(v))!;
    const c = categories.find(c => c.value === v);
    return c ? [divisionName(c.group), c.label].filter(Boolean).join(" › ") : "No category — not shown on the website";
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <h2 className="mr-auto text-2xl font-bold text-neutral-900">{def.icon} {def.label}</h2>
        <input className={`${inputCls} max-w-56`} placeholder="Search…" value={q} onChange={e => setQ(e.target.value)} />
        {def.key === "products" && (
          <ProductCategorySelect filter categories={categories} value={cat} onChange={setCat} />
        )}
        {def.key === "products" && <button className={ghost} disabled={!rows} onClick={() => setBulk(cat)}>+ Add multiple</button>}
        {!def.readOnly && <button disabled={rows === null} className={primary} onClick={startNew}>+ Add new</button>}
      </div>
      {bulk !== null && rows && <BulkProducts categories={categories} existing={rows} initial={bulk} onClose={count => {
        setBulk(null);
        if (count) { setCat(""); setQ(""); void load(); reloadCategories(); }
      }} />}
      {err && !editing && <p className="mb-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{err}</p>}
      {rows === null && err ? (
        <button type="button" className={ghost} onClick={load}>Retry</button>
      ) : rows === null ? <p className="text-neutral-500">Loading…</p> : shown.length === 0 ? (
        <p className="rounded-xl border border-dashed border-neutral-300 p-10 text-center text-neutral-500">Nothing here yet.</p>
      ) : (
        <ul className="divide-y divide-neutral-200 overflow-hidden rounded-xl border border-neutral-200 bg-white">
          {shown.map(r => (
            <li key={r.id} className={`flex items-center gap-4 px-4 py-3 ${def.readOnly ? "" : "cursor-pointer hover:bg-neutral-50"}`}
              onClick={e => {
                if (def.readOnly || (e.target as HTMLElement).closest("button,a")) return;
                setIsNew(false); setErr(""); setEditing({ ...r, ...(def.key === "products" && !(Array.isArray(r.images) && r.images.length) ? { images: r.image ? [r.image] : [] } : {}) });
              }}>
              {typeof r.image === "string" && r.image && !/\.(mp4|webm)/i.test(r.image) && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={r.image} alt="" className="size-12 shrink-0 rounded-md border bg-neutral-50 object-contain" />
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-neutral-900">{String(r[def.title] ?? "")}{def.key === "enquiries" && r.last ? ` ${r.last}` : ""}</p>
                {def.subtitle && <p className="truncate text-sm text-neutral-500">{label(def.subtitle, r[def.subtitle])}</p>}
                {def.key === "products" && emptyCards(r).length > 0 && <p className="truncate text-xs text-amber-700">Shows “On enquiry” for: {emptyCards(r).join(", ")}</p>}
                {def.key === "enquiries" && <p className="truncate text-sm text-neutral-600">{String(r.phone ?? "")} · {String(r.message ?? "")}</p>}
              </div>
              {pageLinks.has(r.id ?? "") && <a className={ghost} href={pageLinks.get(r.id ?? "")} target="_blank" rel="noreferrer">View ↗</a>}
              {def.key === "blogs" && <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${r.published === false ? "bg-neutral-200 text-neutral-600" : "bg-green-100 text-green-700"}`}>{r.published === false ? "Draft" : "Live"}</span>}
              {def.key === "categories" && goProducts && <button className={ghost} onClick={() => goProducts(String(r.slug))}>Products →</button>}
              {!def.readOnly && <button className={ghost} onClick={() => { setIsNew(false); setErr(""); setEditing({ ...r, ...(def.key === "products" && !(Array.isArray(r.images) && r.images.length) ? { images: r.image ? [r.image] : [] } : {}) }); }}>Edit</button>}
              <button className={danger} onClick={() => remove(r)}>Delete</button>
            </li>
          ))}
        </ul>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onMouseDown={e => { if (e.target === e.currentTarget) closeEditor(); }}>
          <div className="flex h-full w-full max-w-4xl flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <h3 className="mr-auto text-lg font-bold">{isNew ? "Add" : "Edit"} — {def.label}</h3>
              {!isNew && pageLinks.has(editing.id ?? "") && <a className={`${ghost} mr-4`} href={pageLinks.get(editing.id ?? "")} target="_blank" rel="noreferrer">View product page ↗</a>}
              <button className="text-2xl leading-none text-neutral-500" onClick={closeEditor} aria-label="Close">×</button>
            </div>
            <div className="flex-1 overflow-y-auto">
            {def.key === "products" && (() => {
              const catVal = String(editing.category ?? "");
              // a division category that is not made yet filters by its division
              const division = selectedDivision(catVal, categories);
              const filt = swCat ?? (division ? "div:" + division : "");
              const list = (rows ?? []).filter(x => inFilter(x, filt, categories));
              const switchTo = (r: Row | null) => {
                if (!canLeave()) return;
                setErr("");
                if (r) { setIsNew(false); setEditing({ ...r, ...(!(Array.isArray(r.images) && r.images.length) ? { images: r.image ? [r.image] : [] } : {}) }); }
                else { const blank: Row = {}; def.fields.forEach(f => { blank[f.name] = f.type === "specs" || f.type === "strings" || f.type === "list" || f.type === "images" ? [] : f.type === "bool" ? f.name !== "hideDiscount" : ""; }); blank.category = filt.startsWith("div:") ? mainValue(filt.slice(4), categories) : filt || catVal; setIsNew(true); setEditing(blank); }
              };
              return (
                <div className="border-b bg-neutral-50 px-8 py-4">
                  <div className="mb-3 flex flex-wrap items-center gap-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">Products in</span>
                    <ProductCategorySelect filter categories={categories} value={filt} onChange={setSwCat} />
                    <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-neutral-600 ring-1 ring-neutral-200">{list.length} {list.length === 1 ? "product" : "products"}</span>
                    <button type="button" className={ghost} onClick={() => {
                      if (!canLeave()) return;
                      setEditing(null); setSwCat(null); setSwQ(""); setBulk(filt);
                    }}>+ Add multiple</button>
                    <button type="button" onClick={() => switchTo(null)} className={`${isNew ? "bg-[#751b26] text-white" : "border border-dashed border-[#751b26] text-[#751b26] hover:bg-white"} ml-auto rounded-lg px-3.5 py-2 text-sm font-semibold`}>+ New product</button>
                  </div>
                  <input className={`${inputCls} mb-2 py-2`} placeholder={`Search ${list.length} products…`} value={swQ} onChange={e => setSwQ(e.target.value)} />
                  {(() => {
                    const vis = list.filter(x => !swQ || String(x.name ?? "").toLowerCase().includes(swQ.toLowerCase()));
                    const idx = vis.findIndex(x => !isNew && String(x.id) === String(editing.id));
                    return (
                      <>
                        <div className="max-h-48 overflow-y-auto rounded-xl border border-neutral-200 bg-white">
                          {vis.map(x => {
                            const on = !isNew && String(x.id) === String(editing.id);
                            return (
                              <button key={String(x.id)} type="button" ref={el => { if (on && el && !el.dataset.seen) { el.dataset.seen = "1"; el.scrollIntoView({ block: "nearest" }); } }} onClick={() => switchTo(x)}
                                className={`flex w-full items-center gap-3 border-b border-neutral-100 px-3 py-1.5 text-left last:border-b-0 ${on ? "bg-[#751b26]/10" : "hover:bg-neutral-50"}`}>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                {typeof x.image === "string" && x.image ? <img src={x.image} alt="" className="size-8 shrink-0 rounded border bg-neutral-50 object-contain" /> : <span className="size-8 shrink-0 rounded border bg-neutral-100" />}
                                <span className={`min-w-0 flex-1 truncate text-sm ${on ? "font-bold text-[#751b26]" : "text-neutral-800"}`}>{String(x.name || "Untitled")}</span>
                                {on && <span className="shrink-0 text-xs font-semibold text-[#751b26]">Editing</span>}
                              </button>
                            );
                          })}
                          {vis.length === 0 && <p className="p-3 text-sm text-neutral-500">{list.length === 0 ? "No products here yet." : "No product matches your search."}</p>}
                        </div>
                        {idx >= 0 && vis.length > 1 && (
                          <div className="mt-2 flex items-center gap-2 text-xs text-neutral-500">
                            <button type="button" className={ghost} disabled={idx === 0} onClick={() => switchTo(vis[idx - 1])}>◀ Previous</button>
                            <span>{idx + 1} of {vis.length}</span>
                            <button type="button" className={ghost} disabled={idx === vis.length - 1} onClick={() => switchTo(vis[idx + 1])}>Next ▶</button>
                          </div>
                        )}
                      </>
                    );
                  })()}
                </div>
              );
            })()}
            <UploadStatus.Provider value={setUploading}>
            <fieldset disabled={busy} key={editing.id ?? "new"} className="space-y-6 px-8 py-6">
              {def.key === "products" && (
                <nav aria-label="Parts of this form" className="sticky top-0 z-30 -mx-8 -mt-6 flex flex-wrap gap-1.5 border-b bg-white px-8 py-3">
                  {def.fields.filter(f => f.group).map(f => (
                    <button key={f.name} type="button" className="rounded-full border border-neutral-300 px-3 py-1 text-xs font-semibold hover:border-[#751b26] hover:text-[#751b26]"
                      onClick={() => document.getElementById(groupId(f.group!))?.scrollIntoView({ behavior: "smooth" })}>{f.group}</button>
                  ))}
                  {!autoValues && String(editing.name ?? "").trim() && <span role="status" className="self-center text-xs text-neutral-500">Loading the page’s text…</span>}
                </nav>
              )}
              {def.fields.filter(f => !f.hidden).map(f => {
                const own = editing[f.name];
                const touched = touchedIn(editing).includes(f.name);
                const automatic = def.key === "products" && isAuto(f.name) ? autoValues?.[f.name] : undefined;
                // the questions come as one whole list, the other boxes show the automatic value while empty
                const useAuto = automatic !== undefined && !touched && (f.name === "faqs" || blank(own));
                const yours = def.key === "products" && isAuto(f.name) && (f.name === "faqs" ? touched || editing.faqsOnly === true || !blank(own) : !blank(own));
                return (
                <Fragment key={f.name}>
                  {f.group && <h4 id={groupId(f.group)} className={`scroll-mt-28 ${groupHeading}`}>{f.group}</h4>}
                  <div className="space-y-1.5">
                  {def.key === "products" && isAuto(f.name) && autoValues && (yours ? (
                    <p className="flex items-center justify-end gap-3 text-xs">
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 font-semibold text-amber-900">Your own</span>
                      <button type="button" className="font-semibold text-[#751b26] underline" onClick={() => {
                        setChanged(true);
                        setEditing(current => current ? { ...current, [f.name]: f.type === "list" || f.type === "specs" ? [] : "", ...(f.name === "faqs" && { faqsOnly: false }), _touched: touchedIn(current).filter(n => n !== f.name) } : null);
                      }}>Back to automatic</button>
                    </p>
                  ) : !blank(automatic) && (
                    <p className="text-right text-xs"><span className="rounded-full bg-green-100 px-2 py-0.5 font-semibold text-green-800">Automatic · on the page now</span></p>
                  ))}
                  <FieldRow key={f.name === "specs" ? priceRevision : f.name} field={f} value={useAuto ? automatic : own} categories={categories} onChange={v => {
                    setChanged(true);
                    setEditing(current => current ? { ...current, [f.name]: v, _touched: [...new Set([...touchedIn(current), f.name])] } : null);
                  }}
                    suggest={def.key === "products" && f.name === "name" ? { items: (rows ?? []).filter(x => !editing.category || x.category === editing.category), currentId: isNew ? undefined : String(editing.id ?? ""), onPick: r => pickProduct(r) } : undefined} />
                  {def.key === "products" && f.name === "mrp" && <DiscountControls key={editing.id ?? "new"} product={editing} update={changes => {
                    setChanged(true);
                    if (changes.specs) setPriceRevision(n => n + 1);
                    setEditing(current => current ? { ...current, ...changes } : null);
                  }} />}
                  {def.key === "products" && f.name === "mrp" && (emptyCards(editing).length
                    ? <p className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900">The product page will say <strong>“On enquiry”</strong> for: {emptyCards(editing).join(", ")}. Add what you know under “Product details” above.</p>
                    : <p className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-800">All summary cards on the product page are filled ✓</p>)}
                  </div>
                </Fragment>
                );
              })}
            </fieldset>
            </UploadStatus.Provider>
            </div>
            <div className="border-t px-6 py-4">
              {err && <p className="mb-3 text-sm text-red-600">{err}</p>}
              <div className="flex gap-3">
                <button className={primary} disabled={locked} onClick={save}>{uploading ? "Uploading pictures..." : busy ? "Saving…" : "Save"}</button>
                <button className={ghost} onClick={closeEditor}>Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- enquiries ---------- */

function EnquiriesManager() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [q, setQ] = useState("");
  const [err, setErr] = useState("");
  const load = useCallback(() => api("/api/admin/c/enquiries").then(setRows).catch(e => { setErr(e.message); setRows([]); }), []);
  useEffect(() => { load(); }, [load]);

  async function remove(r: Row) {
    if (!confirm(`Delete the enquiry from ${String(r.first ?? "")} ${String(r.last ?? "")}?`)) return;
    try { await api(`/api/admin/c/enquiries/${r.id}`, "DELETE"); load(); } catch (e) { setErr((e as Error).message); }
  }
  const shown = (rows ?? []).filter(r => !q || JSON.stringify(r).toLowerCase().includes(q.toLowerCase()));
  const when = (v: unknown) => {
    const d = new Date(String(v));
    return isNaN(+d) ? "" : d.toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  };
  const digits = (p: unknown) => String(p ?? "").replace(/\D/g, "");
  const wa = (p: unknown) => { const d = digits(p); return `https://wa.me/${d.length === 10 ? "91" : ""}${d}`; };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <h2 className="mr-auto text-2xl font-bold text-neutral-900">📩 Enquiries
          {rows && <span className="ml-3 rounded-full bg-[#751b26] px-3 py-1 align-middle text-sm font-semibold text-white">{rows.length}</span>}
        </h2>
        <input className={`${inputCls} max-w-64`} placeholder="Search name, phone, message…" value={q} onChange={e => setQ(e.target.value)} />
        <button className={ghost} onClick={load}>↻ Refresh</button>
      </div>
      {err && <p className="mb-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{err}</p>}
      {rows === null ? <p className="text-neutral-500">Loading…</p> : shown.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-neutral-300 bg-white p-14 text-center">
          <p className="text-4xl">📭</p>
          <p className="mt-3 font-semibold text-neutral-800">No enquiries yet</p>
          <p className="text-sm text-neutral-500">Messages sent from the website contact form will appear here.</p>
        </div>
      ) : (
        <ul className="grid gap-5">
          {shown.map(r => (
            <li key={String(r.id)} className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
              <div className="flex flex-wrap items-center gap-4 border-b border-neutral-100 bg-neutral-50/70 px-5 py-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#751b26] to-[#a02d3d] text-lg font-bold text-white">
                  {String(r.first ?? "?").charAt(0).toUpperCase()}
                </span>
                <div className="mr-auto min-w-0">
                  <p className="truncate text-lg font-bold text-neutral-900">{String(r.first ?? "")} {String(r.last ?? "")}</p>
                  <p className="text-xs font-medium text-neutral-500">{when(r.received)}</p>
                </div>
                <button className={danger} onClick={() => remove(r)}>Delete</button>
              </div>
              <div className="grid gap-4 px-5 py-4 sm:grid-cols-2">
                <a href={`mailto:${String(r.email ?? "")}`} className="flex items-center gap-3 rounded-xl border border-neutral-200 px-4 py-3 text-sm hover:border-[#751b26] hover:bg-[#fdf6f6]">
                  <span className="text-lg">✉️</span>
                  <span className="min-w-0"><small className="block text-xs text-neutral-500">Email</small><span className="block truncate font-semibold text-neutral-900">{String(r.email ?? "")}</span></span>
                </a>
                <div className="flex items-center gap-3 rounded-xl border border-neutral-200 px-4 py-3 text-sm">
                  <span className="text-lg">📞</span>
                  <span className="min-w-0 flex-1"><small className="block text-xs text-neutral-500">Phone</small><span className="block font-semibold text-neutral-900">{String(r.phone ?? "")}</span></span>
                  <a href={`tel:${String(r.phone ?? "")}`} className="rounded-lg bg-neutral-100 px-2.5 py-1.5 text-xs font-semibold hover:bg-neutral-200">Call</a>
                  <a href={wa(r.phone)} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-green-100 px-2.5 py-1.5 text-xs font-semibold text-green-800 hover:bg-green-200">WhatsApp</a>
                </div>
              </div>
              <div className="px-5 pb-5">
                <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-500">Message</p>
                <p className="whitespace-pre-wrap rounded-xl bg-[#fbf3f2] px-4 py-3 text-[15px] leading-relaxed text-neutral-800">{String(r.message ?? "")}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ---------- single page content ---------- */

function SingletonEditor({ def, embedded = false, canReset = false, onSaved, onDirty }: { def: SingletonDef; embedded?: boolean; canReset?: boolean; onSaved?: () => void; onDirty?: (dirty: boolean) => void }) {
  const [data, setData] = useState<Row | null>(null);
  const [dirty, setDirty] = useState(false);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const load = useCallback(() => { api(`/api/admin/content/${def.key}`).then(result => { setData(result); setDirty(false); setMsg(""); }).catch(e => setMsg(e.message)); }, [def.key]);
  useEffect(() => { load(); }, [load]);
  // tell the drawer, and warn before a refresh or closed tab throws typed changes away
  useEffect(() => {
    onDirty?.(dirty);
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty, onDirty]);
  async function save() {
    setBusy(true); setMsg("");
    try { await api(`/api/admin/content/${def.key}`, "PUT", data); setDirty(false); setMsg("Saved ✓ — the website is updated."); onSaved?.(); } catch (e) { setMsg((e as Error).message); }
    setBusy(false);
  }
  async function reset() {
    if (!confirm("Remove all your changes in this section and go back to the original content?")) return;
    setBusy(true);
    try { await api(`/api/admin/content/${def.key}`, "DELETE"); load(); setMsg("Reset to original ✓"); onSaved?.(); } catch (e) { setMsg((e as Error).message); }
    setBusy(false);
  }
  if (!data) return msg ? (
    <div role="alert" className="rounded-xl border border-rose-200 bg-white p-5">
      <h2 className="font-semibold">{def.label}</h2>
      <p className="my-3 text-rose-900">{msg}</p>
      <button type="button" onClick={load} className="rounded-lg bg-wine px-4 py-2 text-white">Retry</button>
    </div>
  ) : <p className="text-neutral-500">Loading…</p>;
  return (
    <div>
      {!embedded && <h2 className="mb-1 text-2xl font-bold text-neutral-900">{def.icon} {def.label}</h2>}
      {def.hint && <p className="mb-4 text-sm text-neutral-500">{def.hint}</p>}
      <div className={embedded ? "space-y-5" : "mt-4 rounded-xl border border-neutral-200 bg-white p-6 lg:p-8"}>
        <div className={embedded ? "grid gap-5 sm:grid-cols-2" : "grid gap-x-10 gap-y-6 lg:grid-cols-2 2xl:grid-cols-3"}>
          {def.fields.map(f => (
            <Fragment key={f.name}>
              {f.group && <h3 className={`col-span-full ${groupHeading}`}>{f.group}</h3>}
              <div className={embedded ? (f.half ? "" : "sm:col-span-2") : f.type === "list" || f.type === "strings" || f.type === "specs" ? "lg:col-span-full" : ""}>
                {/* from the latest values: a picture can finish uploading after other fields were edited */}
                <FieldRow field={f} value={data[f.name]} categories={[]} onChange={v => { setData(current => ({ ...current, [f.name]: v })); setDirty(true); }} />
              </div>
            </Fragment>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3 border-t border-neutral-100 pt-5">
          <button className={primary} disabled={busy} onClick={save}>{busy ? "Please wait…" : "Save changes"}</button>
          {canReset && <button className={danger} disabled={busy} onClick={reset}>Reset to original</button>}
          {msg && <span className="text-sm text-neutral-700">{msg}</span>}
        </div>
      </div>
    </div>
  );
}

/* ---------- home page sections ---------- */

function HomeSections({ go }: { go: (tab: string) => void }) {
  const [layout, setLayout] = useState<{ order: string[]; hidden: string[] } | null>(null);
  const [editKey, setEditKey] = useState<string | null>(null);
  const [err, setErr] = useState("");
  const unsaved = useRef(false);
  const markUnsaved = useCallback((value: boolean) => { unsaved.current = value; }, []);
  useEffect(() => { api("/api/admin/home-layout").then(setLayout).catch(e => setErr(e.message)); }, []);

  async function update(next: { order: string[]; hidden: string[] }) {
    const previous = layout;
    setLayout(next);
    try { await api("/api/admin/home-layout", "PUT", next); setErr(""); } catch (e) { setLayout(previous); setErr("Not saved: " + (e as Error).message); }
  }
  function closeEditor() {
    if (unsaved.current && !confirm("Discard unsaved changes?")) return;
    unsaved.current = false;
    setEditKey(null);
  }
  if (!layout) return <p className="text-neutral-500">{err || "Loading…"}</p>;
  const move = (i: number, d: number) => {
    const order = [...layout.order];
    const j = i + d;
    if (j < 0 || j >= order.length) return;
    [order[i], order[j]] = [order[j], order[i]];
    update({ ...layout, order });
  };
  const toggle = (key: string) => update({ ...layout, hidden: layout.hidden.includes(key) ? layout.hidden.filter(k => k !== key) : [...layout.hidden, key] });
  const editDef = singletons.find(x => x.key === editKey);
  const editMeta = homeSectionList.find(x => x.key === editKey);

  return (
    <div>
      <h2 className="text-2xl font-bold text-neutral-900">🏠 Home page — sections</h2>
      <p className="mb-5 mt-1 text-sm text-neutral-500">Edit the content of each section, hide a section from the home page, or change the order with the arrows. Changes go live straight away.</p>
      {err && <p className="mb-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{err}</p>}
      <ol className="grid gap-3 xl:grid-cols-2">
        {layout.order.map((key, i) => {
          const meta = homeSectionList.find(x => x.key === key);
          if (!meta) return null;
          const hidden = layout.hidden.includes(key);
          return (
            <li key={key} className={`flex flex-wrap items-center gap-3 rounded-xl border bg-white px-4 py-3 ${hidden ? "border-dashed border-neutral-300 opacity-70" : "border-neutral-200"}`}>
              <div className="flex flex-col">
                <button className="px-1 text-xs leading-none text-neutral-500 hover:text-[#751b26] disabled:opacity-25" disabled={i === 0} onClick={() => move(i, -1)} aria-label="Move up">▲</button>
                <button className="px-1 text-xs leading-none text-neutral-500 hover:text-[#751b26] disabled:opacity-25" disabled={i === layout.order.length - 1} onClick={() => move(i, 1)} aria-label="Move down">▼</button>
              </div>
              <span className="grid size-10 place-items-center rounded-lg bg-[#f7e6e6] text-lg">{meta.icon}</span>
              <div className="mr-auto min-w-0">
                <p className="font-semibold text-neutral-900">{i + 1}. {meta.label}</p>
                <p className={`text-xs font-semibold ${hidden ? "text-neutral-500" : "text-green-700"}`}>{hidden ? "Hidden on website" : "Visible on website"}</p>
              </div>
              {"list" in meta && meta.list && <button className={ghost} onClick={() => go(meta.list as string)}>{"listLabel" in meta ? meta.listLabel : "Manage items"}</button>}
              <button className={ghost} onClick={() => setEditKey(key)}>Edit content</button>
              <button className={hidden ? primary : danger} onClick={() => toggle(key)}>{hidden ? "Show" : "Hide"}</button>
            </li>
          );
        })}
      </ol>

      {editDef && editMeta && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onMouseDown={e => { if (e.target === e.currentTarget) closeEditor(); }}>
          <div className="flex h-full w-full max-w-4xl flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <h3 className="text-lg font-bold">{editMeta.icon} {editMeta.label}</h3>
              <button className="text-2xl leading-none text-neutral-500" onClick={closeEditor} aria-label="Close">×</button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <SingletonEditor key={editDef.key} def={editDef} embedded canReset onDirty={markUnsaved} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- change password ---------- */

function PasswordField({ label, value, onChange, autoComplete }: { label: string; value: string; onChange: (v: string) => void; autoComplete: string }) {
  const [show, setShow] = useState(false);
  const id = "pw-" + label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold text-neutral-800">{label}</label>
      <div className="relative">
        <input id={id} className={`${inputCls} pr-12`} type={show ? "text" : "password"} value={value} autoComplete={autoComplete} onChange={e => onChange(e.target.value)} />
        <button type="button" onClick={() => setShow(v => !v)} aria-label={`${show ? "Hide" : "Show"} ${label.toLowerCase()}`} title={show ? "Hide password" : "Show password"}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-neutral-500 transition hover:text-[#751b26]">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" />
            {show && <path d="m3 3 18 18" />}
          </svg>
        </button>
      </div>
    </div>
  );
}

function ChangePassword() {
  const [username, setUsername] = useState("");
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [again, setAgain] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => { api("/api/admin/password").then(d => setUsername(d.username)).catch(() => {}); }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    if (next !== again) return setMsg({ ok: false, text: "The two new passwords do not match" });
    setBusy(true);
    try {
      const d = await api("/api/admin/password", "POST", { username, current, next });
      setUsername(d.username); setCurrent(""); setNext(""); setAgain("");
      setMsg({ ok: true, text: "Password changed ✓ — use the new one next time you sign in." });
    } catch (x) { setMsg({ ok: false, text: (x as Error).message }); }
    setBusy(false);
  }
  return (
    <div>
      <h2 className="text-2xl font-bold text-neutral-900">🔑 Change password</h2>
      <p className="mb-5 mt-1 text-sm text-neutral-500">Choose a strong password of at least 8 characters. You can also change the username.</p>
      <form onSubmit={submit} className="w-full space-y-6 rounded-xl border border-neutral-200 bg-white p-6 lg:p-10">
        <div>
          <label className="mb-1 block text-sm font-semibold text-neutral-800">Username</label>
          <input className={inputCls} value={username} autoComplete="username" onChange={e => setUsername(e.target.value)} />
        </div>
        <PasswordField label="Current password" value={current} onChange={setCurrent} autoComplete="current-password" />
        <div className="grid gap-5 sm:grid-cols-2">
          <PasswordField label="New password" value={next} onChange={setNext} autoComplete="new-password" />
          <PasswordField label="Repeat new password" value={again} onChange={setAgain} autoComplete="new-password" />
        </div>
        {msg && <p role="alert" className={`rounded-lg px-4 py-3 text-sm font-medium ${msg.ok ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"}`}>{msg.text}</p>}
        <button className={primary} disabled={busy || !current || !next || !again}>{busy ? "Saving…" : "Change password"}</button>
      </form>
    </div>
  );
}

/* ---------- shell ---------- */

const tabFromUrl = () => window.location.pathname.split("/")[2] || "home";

function Login({ onDone }: { onDone: () => void }) {
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  async function go(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr("");
    try { await api("/api/admin/login", "POST", { username: u, password: p }); onDone(); } catch (x) { setErr((x as Error).message); }
    setBusy(false);
  }
  const field = "peer w-full rounded-xl border border-neutral-200 bg-neutral-50/70 py-3.5 pl-12 pr-4 text-[15px] text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-[#751b26] focus:bg-white focus:ring-4 focus:ring-[#751b26]/10";
  const icon = "pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-neutral-400 transition peer-focus:text-[#751b26]";
  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-gradient-to-br from-[#3d0c14] via-[#6d1824] to-[#9b2a3a] p-14 text-white lg:flex lg:flex-col lg:justify-between">
        <div aria-hidden="true" className="absolute -right-32 -top-32 size-[28rem] rounded-full bg-white/[0.06]" />
        <div aria-hidden="true" className="absolute -bottom-40 -left-24 size-[34rem] rounded-full bg-white/[0.05]" />
        <div aria-hidden="true" className="absolute right-24 bottom-32 size-40 rounded-full border border-white/15" />
        <div className="relative">
          <span className="inline-block rounded-2xl bg-white px-5 py-3 shadow-xl shadow-black/20">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/biozest-logo-new.png" alt="BioZest Healthcare" className="h-11 w-auto" />
          </span>
        </div>
        <div className="relative max-w-md">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white/80 ring-1 ring-white/15">
            <span className="size-1.5 rounded-full bg-emerald-300" />Admin Console
          </p>
          <h1 className="font-serif text-5xl font-semibold leading-[1.1]">
            Run your website, <em className="block font-normal text-rose-200">effortlessly.</em>
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-white/70">
            Update products, certificates, testimonials, blogs and more. Every change goes live on the website instantly.
          </p>
          <ul className="mt-9 space-y-3.5 text-[15px] text-white/85">
            {["Products, categories and certificates", "Image uploads with Cloudinary", "Customer enquiries in one place"].map(t => (
              <li key={t} className="flex items-center gap-3">
                <span className="grid size-6 place-items-center rounded-full bg-white/15 ring-1 ring-white/20">
                  <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg>
                </span>{t}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-sm text-white/45">© {new Date().getFullYear()} BioZest Healthcare Pvt. Ltd.</p>
      </aside>

      <main className="relative grid place-items-center bg-[radial-gradient(circle_at_top_right,#fbeceb,transparent_55%)] px-6 py-12">
        <form onSubmit={go} className="w-full max-w-[26rem]">
          <span className="mb-8 inline-block rounded-xl bg-white px-4 py-2 shadow-md ring-1 ring-neutral-100 lg:hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/biozest-logo-new.png" alt="BioZest Healthcare" className="h-9 w-auto" />
          </span>
          <h2 className="font-serif text-4xl font-semibold tracking-tight text-neutral-900">Welcome back</h2>
          <p className="mt-2 text-neutral-500">Sign in to manage your website content.</p>

          <div className="mt-9 space-y-5">
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-neutral-700">Username</span>
              <span className="relative block">
                <input className={field} placeholder="Enter your username" autoComplete="username" autoFocus value={u} onChange={e => setU(e.target.value)} />
                <svg className={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>
              </span>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-neutral-700">Password</span>
              <span className="relative block">
                <input className={`${field} pr-12`} type={show ? "text" : "password"} placeholder="Enter your password" autoComplete="current-password" value={p} onChange={e => setP(e.target.value)} />
                <svg className={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="10" width="16" height="11" rx="2.5" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>
                <button type="button" onClick={() => setShow(v => !v)} aria-label={show ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-neutral-400 transition hover:text-[#751b26]">
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" />
                    {show && <path d="m3 3 18 18" />}
                  </svg>
                </button>
              </span>
            </label>
          </div>

          {err && (
            <p role="alert" className="mt-5 flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 ring-1 ring-red-100">
              <svg viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 8v5m0 3h.01" /></svg>{err}
            </p>
          )}

          <button disabled={busy || !u || !p}
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#751b26] to-[#a02d3d] px-5 py-3.5 text-[15px] font-semibold text-white shadow-lg shadow-[#751b26]/25 transition hover:shadow-xl hover:shadow-[#751b26]/30 hover:brightness-110 active:scale-[.99] disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none">
            {busy && <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
            {busy ? "Signing in…" : "Sign in"}
          </button>
          <p className="mt-8 flex items-center justify-center gap-2 text-xs text-neutral-400">
            <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="10" width="16" height="11" rx="2.5" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>
            Secure area · authorised staff only
          </p>
        </form>
      </main>
    </div>
  );
}

export default function AdminApp() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [tab, setTab] = useState(() => typeof window === "undefined" ? "home" : tabFromUrl());
  const [jump, setJump] = useState<{ cat: string; edit: string }>({ cat: "", edit: "" });
  const [categories, setCategories] = useState<Option[]>([]);
  const [menu, setMenu] = useState(false);

  const [categoryError, setCategoryError] = useState("");
  const loadCategories = useCallback(() => api("/api/admin/c/categories").then((rows: Row[]) => {
    setCategories(rows.map(r => ({ value: String(r.slug), label: String(r.label), group: divisionOf(r.group, r.label) })).sort((a, b) => a.label.localeCompare(b.label)));
    setCategoryError("");
  }).catch(e => setCategoryError(e.message)), []);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    fetch("/api/admin/me").then(r => { setJump({ cat: q.get("cat") ?? "", edit: q.get("edit") ?? "" }); setAuthed(r.ok); }).catch(() => setAuthed(false));
  }, []);
  useEffect(() => { if (authed) loadCategories(); }, [authed, loadCategories]);
  // every menu page gets its own address (/admin/products) so refresh, back button and sharing work
  const firstTab = useRef(true);
  useEffect(() => {
    if (firstTab.current) { firstTab.current = false; return; }
    if (tabFromUrl() !== tab) window.history.pushState(null, "", tab === "home" ? "/admin" : `/admin/${tab}`);
  }, [tab]);
  useEffect(() => {
    const onPop = () => { setJump({ cat: "", edit: "" }); setTab(tabFromUrl()); };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  if (authed === null) return <div className="grid min-h-screen place-items-center text-neutral-500">Loading…</div>;
  if (!authed) return <Login onDone={() => setAuthed(true)} />;

  const col = collections.find(c => c.key === tab);
  const single = singletons.find(s => s.key === tab);
  const menuItem = (k: string, icon: string, label: string) => (
    <button key={k} onClick={() => { setJump({ cat: "", edit: "" }); setTab(k); setMenu(false); }}
      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium ${tab === k ? "bg-white/15 text-white" : "text-white/75 hover:bg-white/10"}`}>
      <span>{icon}</span>{label}
    </button>
  );

  return (
    <div className="min-h-screen bg-neutral-100 text-neutral-900 lg:flex">
      <header className="flex items-center justify-between bg-[#751b26] px-4 py-3 text-white lg:hidden">
        <strong>BioZest Admin</strong>
        <button onClick={() => setMenu(m => !m)} className="text-2xl" aria-label="Menu">☰</button>
      </header>
      <aside className={`${menu ? "block" : "hidden"} w-full shrink-0 bg-[#751b26] p-4 lg:sticky lg:top-0 lg:block lg:h-screen lg:w-64 lg:overflow-y-auto`}>
        <p className="mb-6 hidden px-3 text-lg font-bold tracking-tight text-white lg:block">BioZest <span className="font-normal text-white/60">Admin</span></p>
        <p className="mb-1 px-3 text-xs font-semibold uppercase tracking-wider text-white/50">Page content</p>
        {menuItem("home", "🏠", "Home page (sections)")}
        {singletons.filter(s => !homeSectionList.some(h => h.key === s.key)).map(s => menuItem(s.key, s.icon, s.label))}
        <p className="mb-1 mt-5 px-3 text-xs font-semibold uppercase tracking-wider text-white/50">Lists</p>
        {collections.map(c => menuItem(c.key, c.icon, c.label))}
        <div className="mt-6 space-y-1 border-t border-white/15 pt-4">
          <button onClick={() => { setTab("password"); setMenu(false); }}
            className={`block w-full rounded-lg px-3 py-2 text-left text-sm ${tab === "password" ? "bg-white/15 text-white" : "text-white/75 hover:bg-white/10"}`}>🔑 Change password</button>
          <a href="/" target="_blank" className="block rounded-lg px-3 py-2 text-sm text-white/75 hover:bg-white/10">↗ View website</a>
          <button className="block w-full rounded-lg px-3 py-2 text-left text-sm text-white/75 hover:bg-white/10"
            onClick={async () => { await api("/api/admin/logout", "POST"); setAuthed(false); }}>Log out</button>
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-4 sm:p-8"><div key={tab}>
        {col && col.key === "enquiries" && <EnquiriesManager />}
        {categoryError && tab === "products" && (
          <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-red-800">
            Could not load categories. {categoryError} <button className={ghost} onClick={loadCategories}>Retry</button>
          </p>
        )}
        {col && col.key !== "enquiries" && <CollectionManager key={col.key + jump.cat + jump.edit} def={col} categories={categories} reloadCategories={loadCategories}
          initialCat={col.key === "products" ? jump.cat : ""} initialEdit={col.key === "products" ? jump.edit : ""}
          goProducts={cat => { setJump({ cat, edit: "" }); setTab("products"); }} />}
        {single && !col && <SingletonEditor key={single.key} def={single} />}
        {tab === "home" && <HomeSections go={setTab} />}
        {tab === "password" && <ChangePassword />}
      </div></main>
    </div>
  );
}
