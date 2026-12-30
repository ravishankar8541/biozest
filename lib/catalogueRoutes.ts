type Route = { category: string; product: string; division: string; label: string; href: string };

export function buildProductRoutes(
  divisions: Map<string, { slug: string; label: string }>,
  products: { category: string; slug: string }[],
) {
  const canonical = new Map<string, Route>();
  const legacy = new Map<string, Route>();
  const reserved = new Set(products.map(p => divisions.get(p.category)?.slug + "/" + p.slug));
  for (const p of products) {
    const group = divisions.get(p.category);
    if (!group) continue;
    const base = group.slug + "/" + p.slug;
    let path = base;
    // Two subcategories can have products with the same name.
    for (let n = 2; canonical.has(path); n++) {
      path = base + "-" + n;
      while (reserved.has(path)) path = base + "-" + ++n;
    }
    const route = {
      category: p.category, product: p.slug, division: group.slug,
      label: group.label, href: "/products/" + path,
    };
    canonical.set(path, route);
    legacy.set(p.category + "/" + p.slug, route);
  }
  return { canonical, legacy };
}
