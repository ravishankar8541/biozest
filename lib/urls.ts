// Clean addresses, e.g. /molecules/c/page/2, /molecules/search/abemaciclib, /search/ertapenem
export const segment = (text: string) => encodeURIComponent(text.trim().toLowerCase());

export function unsegment(value = "") {
  try { return decodeURIComponent(value); } catch { return value; }
}

export function moleculesPath(letter = "", q = "", page = 1) {
  let path = "/molecules";
  if (letter) path += "/" + letter.toLowerCase();
  if (q.trim()) path += "/search/" + segment(q);
  if (page > 1) path += "/page/" + page;
  return path;
}

export const searchPath = (q: string) => (q.trim() ? "/search/" + segment(q) : "/search");
