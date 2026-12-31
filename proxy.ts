import { NextResponse, type NextRequest } from "next/server";
import { moleculesPath, searchPath, segment, unsegment } from "./lib/urls";

// Turns ?query addresses (search forms, old bookmarks) into clean ones.
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const get = (key: string) => (url.searchParams.get(key) ?? "").trim();
  const q = get("q");
  if (q === "." || q === "..") return; // not usable as a path segment

  if (url.pathname === "/search" && url.searchParams.has("q")) {
    url.pathname = searchPath(q);
    url.searchParams.delete("q");
  } else if (url.pathname === "/molecules" && (url.searchParams.has("q") || url.searchParams.has("alpha") || url.searchParams.has("page"))) {
    const letter = /^[a-z]$/i.test(get("alpha")) ? get("alpha") : "";
    url.pathname = moleculesPath(letter, q, Number.parseInt(get("page"), 10) || 1);
    for (const key of ["q", "alpha", "page"]) url.searchParams.delete(key);
  } else if (url.pathname === "/admin" && url.searchParams.has("tab")) {
    const tab = get("tab");
    url.pathname = /^[a-z]+$/i.test(tab) && tab !== "home" ? "/admin/" + tab : "/admin";
    url.searchParams.delete("tab");
  } else {
    const match = url.pathname.match(/^(\/search\/|\/molecules\/(?:[a-z]\/)?search\/)([^/]+)(\/page\/\d+)?$/i);
    if (!match) return;
    const term = segment(unsegment(match[2]));
    const clean = match[1].toLowerCase() + term + (match[3] ?? "");
    if (!term || clean === url.pathname) return;
    url.pathname = clean;
  }

  return NextResponse.redirect(url);
}

export const config = { matcher: ["/search/:path*", "/molecules/:path*", "/admin"] };
