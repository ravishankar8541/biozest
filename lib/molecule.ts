// Turns a product's "Composition" text into a molecule name:
// "Olaparib 150 mg" -> "Olaparib", "Ceftazidime and avibactam" -> "Ceftazidime + Avibactam"
export function moleculeName(composition: string) {
  return composition
    .replace(/\([^)]*\)/g, " ")                                   // (r-DNA origin), (HCG)
    .replace(/\b\d[\d.,]*\s*(mg|mcg|µg|gm|g|ml|iu|miu|%)(\/\s*ml)?(?![a-z])/gi, " ") // strength
    .replace(/\b(I\.P\.|IP|B\.P\.|BP|U\.S\.P\.|USP)(?![a-z])/g, " ")            // pharmacopoeia
    .split(/\s+and\s+|\s*\+\s*|\s*&\s*/i)
    .map(part => part.replace(/\s+/g, " ").replace(/^human\s+(?=chorionic)/i, "").trim())
    .filter(Boolean)
    .map(part => part[0].toUpperCase() + part.slice(1))
    .join(" + ");
}

export const compositionsOf = (specs: string[][]) =>
  specs.filter(([label]) => /composition|salt|molecule|generic/i.test(label))
    .map(([, value]) => moleculeName(value)).filter(Boolean);
