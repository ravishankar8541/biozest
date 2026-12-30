export const bulkColumns = ["Product name", "Manufacturer", "Indicative price", "Strength", "Pack size", "Composition", "MRP"];

export function parseProductRows(text: string) {
  const rows = text.split(/\r?\n/).filter(line => line.trim()).map(line => line.split("\t").map(cell => cell.trim()));
  if (rows[0]?.[0].toLowerCase() === "product name") rows.shift();
  if (!rows.length) throw new Error("Paste at least one product name.");
  return rows.map((cells, i) => {
    if (!cells[0] || cells.length > bulkColumns.length || cells.some(cell => cell.startsWith('"') || cell.length > 1000)) {
      throw new Error("Check row " + (i + 1) + ". Use one line per product and up to seven tab-separated columns.");
    }
    return {
      name: cells[0],
      specs: cells.slice(1, 6).flatMap((value, j) => value ? [[bulkColumns[j + 1], value]] : []),
      mrp: cells[6] ?? "",
    };
  });
}
