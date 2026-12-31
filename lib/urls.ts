// Clean addresses, e.g. /molecules/c/page/2, /molecules/search/abemaciclib, /search/ertapenem
// Keep decimal strengths (e.g. 2.5 mg) while making separators URL-safe.
export function segment(text: string) {
  const slug = text.normalize("NFC").toLowerCase()
    .replace(/(?<!\d)\.|\.(?!\d)/g, "-")
    .replace(/[^\p{L}\p{M}\p{N}.]+/gu, "-")
    .replace(/^-+|-+$/g, "");
  return encodeURIComponent(slug);
}

export function unsegment(value = "") {
  try { return decodeURIComponent(value).replace(/-/g, " "); } catch { return value; }
}

export function moleculesPath(letter = "", q = "", page = 1) {
  let path = "/molecules";
  if (letter) path += "/" + letter.toLowerCase();
  const term = segment(q);
  if (term) path += "/search/" + term;
  if (page > 1) path += "/page/" + page;
  return path;
}

export function searchPath(q: string) {
  const term = segment(q);
  return term ? "/search/" + term : "/search";
}
