export function comparePrices(price?: string, mrp?: string) {
  const parse = (text?: string) => text && formatCardPrice(text.trim()).replaceAll(",", "")
    .match(/^₹ (\d+(?:\.\d+)?)(\/[a-z]+)?$/i);
  const sale = parse(price);
  if (!sale || Number(sale[1]) <= 0) return { mrp, discount: 0, crossed: undefined };
  const amount = Number(sale[1]);
  // Local preview only. Never manufacture a retail price in production.
  if (!mrp && process.env.NODE_ENV === "development") {
    mrp = formatCardPrice(String(Math.ceil(amount / 0.7)) + (sale[2] ?? ""));
  }
  const retail = parse(mrp);
  if (!retail || Number(retail[1]) <= amount ||
      (retail[2] && retail[2].toLowerCase() !== sale[2]?.toLowerCase())) {
    return { mrp, discount: 0, crossed: undefined };
  }
  const original = Number(retail[1]);
  return {
    mrp,
    crossed: formatCardPrice(retail[1]),
    discount: Math.floor((original - amount) * 100 / original),
  };
}

export function formatCardPrice(value: string, pack?: string) {
  const match = value.match(/^(?:₹|rs\.?|inr)?\s*(\d[\d,]*(?:\.\d{1,2})?)(?:\s*(?:\/|per\s+)\s*([a-z]+))?$/i);
  if (!match) return value;
  const amount = Number(match[1].replaceAll(",", "")).toLocaleString("en-IN", { maximumFractionDigits: 2 });
  const unit = match[2] || pack?.trim().match(/^1\s+(?:single[- ]use\s+)?(vial|bottle|strip|box|tube|pack|piece|syringe|ampoule)\b/i)?.[1];
  return "₹ " + amount + (unit ? "/" + unit[0].toUpperCase() + unit.slice(1) : "");
}
