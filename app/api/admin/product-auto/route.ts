import { NextResponse } from "next/server";
import { withDatabaseErrors } from "@/app/api/admin/databaseErrors";
import { isAdmin } from "@/lib/auth";
import { getBanners, getCategory, getMolecule, getPage } from "@/lib/data";
import { compositionsOf } from "@/lib/molecule";
import { moleculeInfo } from "@/lib/moleculeInfo";
import { autoFields, productContent, type ContentProduct } from "@/lib/productContent";
import { clean, collections, mainDivision, normalizeProduct, slugify, staticDivisionLabel } from "@/lib/schema";

// What the product page would show for this (unsaved) product if each box were left empty.
// Only reads; nothing is saved.
async function handlePOST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const fields = collections.find(c => c.key === "products")!.fields;
  const draft = normalizeProduct(clean(fields, await req.json().catch(() => ({})))) as unknown as ContentProduct & { category: string };

  const ingredients = [...new Set(compositionsOf(draft.specs))];
  const key = ingredients.length === 1 ? slugify(ingredients[0]) : "";
  const molecule = key ? (await getMolecule(key))?.info ?? moleculeInfo[key] : undefined;
  const division = mainDivision(draft.category);
  const category = division ? staticDivisionLabel(division) : (await getCategory(draft.category))?.category.label ?? "";
  const [page, banners] = await Promise.all([getPage("productPage"), getBanners()]);
  const show = (p: ContentProduct) => productContent(p, page, molecule, category, banners.productsImage);

  // one field at a time emptied, so the other boxes the admin has written still count
  const empty = { faqs: draft.faqs, references: [] } as Record<string, unknown>;
  return NextResponse.json(Object.fromEntries(autoFields.map(name =>
    [name, show({ ...draft, [name]: name in empty ? empty[name] : "" })[name]])));
}

export const POST = withDatabaseErrors(handlePOST);
