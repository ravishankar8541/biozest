import { NextResponse, type NextRequest } from "next/server";
import { getAllProducts, getMolecules } from "@/lib/data";

// Suggestions for the navbar search bar.
export async function GET(request: NextRequest) {
  const q = (request.nextUrl.searchParams.get("q") ?? "").trim().toLowerCase().slice(0, 100);
  if (q.length < 2) return NextResponse.json([]);
  const [products, molecules] = await Promise.all([getAllProducts(), getMolecules()]);
  // names that start with the typed text come first
  const pick = (names: string[], type: string, limit: number) => [...new Set(names)]
    .filter(n => n.toLowerCase().includes(q))
    .sort((a, b) => Number(b.toLowerCase().startsWith(q)) - Number(a.toLowerCase().startsWith(q)) || a.localeCompare(b))
    .slice(0, limit)
    .map(text => ({ text, type }));
  return NextResponse.json([...pick(molecules, "Molecule", 5), ...pick(products.map(p => p.name), "Product", 5)]);
}
