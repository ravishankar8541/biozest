export function comparePrices(price?: string, mrp?: string) {
  const parse = (text?: string) => text && formatCardPrice(text.trim()).replaceAll(",", "")
    .match(/^₹ (\d+(?:\.\d+)?)(\/[a-z]+)?$/i);
  const sale = parse(price);
  if (!sale || Number(sale[1]) <= 0) return { mrp, discount: 0, crossed: undefined };
  const amount = Number(sale[1]);
  const retail = parse(mrp);
  if (!retail || Number(retail[1]) <= amount ||
      (retail[2] && retail[2].toLowerCase() !== sale[2]?.toLowerCase())) {
    return { mrp, discount: 0, crossed: undefined };
  }
  const original = Number(retail[1]);
  return {
    mrp,
    crossed: formatCardPrice(retail[1]),
    discount: Math.min(99.99, Math.round((original - amount) * 10000 / original) / 100),
  };
}

export function productDiscount(specs: string[][], mrp?: string) {
  const value = (pattern: RegExp) => specs.find(([key]) => pattern.test(key))?.[1]?.trim();
  const price = value(/price/i)?.replace(/ \(Demo\)$/, "");
  const pack = value(/^pack(aging)?( size)?$/i);
  return comparePrices(price && formatCardPrice(price, pack), mrp?.trim() || value(/^m\.?r\.?p\.?$/i)).discount;
}

export function formatCardPrice(value: string, pack?: string) {
  const match = value.match(/^(?:₹|rs\.?|inr)?\s*(\d[\d,]*(?:\.\d{1,2})?)(?:\s*(?:\/|per\s+)\s*([a-z]+))?$/i);
  if (!match) return value;
  const amount = Number(match[1].replaceAll(",", "")).toLocaleString("en-IN", { maximumFractionDigits: 2 });
  const unit = match[2] || pack?.trim().match(/^1\s+(?:single[- ]use\s+)?(vial|bottle|strip|box|tube|pack|piece|syringe|ampoule)\b/i)?.[1];
  return "₹ " + amount + (unit ? "/" + unit[0].toUpperCase() + unit.slice(1) : "");
}

/** Return a new specs array, preserving the pack unit and rounding to paise. */
export function applyDiscount(specs: string[][], mrp: string, percent: number) {
  if (!Number.isFinite(percent) || percent < 0 || percent >= 100) return null;
  const index = specs.findIndex(([label]) => /^(indicative |selling |unit |product )?price$/i.test(label.trim()));
  const pack = specs.find(([label]) => /^pack(aging)?( size)?$/i.test(label))?.[1];
  const parse = (raw: string) => formatCardPrice(raw.trim().replace(/ \(Demo\)$/, ""), pack)
    .replaceAll(",", "").match(/^₹ (\d+(?:\.\d+)?)(\/[a-z]+)?$/i);
  const retail = parse(mrp);
  const current = specs[index]?.[1]?.trim();
  const sale = current ? parse(current) : null;
  if (!retail || (current && !sale) ||
      (retail[2] && sale?.[2] && retail[2].toLowerCase() !== sale[2].toLowerCase())) return null;
  const paise = Math.round(Number(retail[1]) * 100);
  const amount = Math.round(paise * (10000 - Math.round(percent * 100)) / 10000);
  if (!Number.isSafeInteger(amount) || amount <= 0 || (percent > 0 && amount >= paise)) return null;
  const price = formatCardPrice((amount / 100).toFixed(2) + (sale?.[2] || retail[2] || ""));
  const next = [...specs];
  next[index < 0 ? specs.length : index] = [specs[index]?.[0] || "Indicative price", price];
  return { specs: next, price };
}
