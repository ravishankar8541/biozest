import { buildProductRoutes } from "./catalogueRoutes";
import { cache } from "react";
import { getAllProducts, getGroups } from "./data";

// Keep category-local identifiers for the catalogue and old bookmarks.
export const productRoutes = cache(async () => {
  const [groups, products] = await Promise.all([getGroups(), getAllProducts()]);
  const divisions = new Map(groups.flatMap(group =>
    group.items.map(item => [item.slug, group] as const)
  ));
  return buildProductRoutes(divisions, products);
});
