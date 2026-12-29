export const categories = ["Team", "Exhibitions", "Office", "Storage"] as const;
type Category = typeof categories[number];
export type Photo = { image: string; category: Category; title: string; hidden: boolean };

export function validPhoto(doc: Record<string, unknown>) {
  return categories.some(c => c === doc.category) && typeof doc.image === "string" &&
    /^(?:\/(?:gallery|team)\/[\w-]+\.webp$|https:\/\/res\.cloudinary\.com\/[^\s]+$)/.test(doc.image);
}

const originals: [number | string, Category, string][] = [
  [21, "Team", "New office celebration"],
  [5, "Exhibitions", "Meeting at the Xieon booth"],
  [1, "Office", "Inside the BioZest office"],
  ["iphex", "Exhibitions", "BioZest at iPHEX"],
  [20, "Team", "Team appreciation"],
  [12, "Office", "Office workspace"],
  [3, "Exhibitions", "At the iPHEX entrance"],
  ["life", "Team", "A day out with the team"],
  [4, "Exhibitions", "On the exhibition floor"],
  [6, "Team", "Team gathering"],
  [2, "Office", "Visitor seating"],
  [13, "Office", "Certificates on display"],
  [15, "Office", "A tour of the office"],
  [14, "Office", "Team workstations"],
  [11, "Storage", "Inside the stockroom"],
  [16, "Storage", "Refrigerated medicine storage"],
  [19, "Storage", "Medicine inventory"],
  [9, "Storage", "BioZest storage racks"],
  [17, "Storage", "Chest freezer"],
  [7, "Storage", "Stockroom shelving"],
  [8, "Storage", "Bulk cartons"],
  [10, "Storage", "Packaged medicines"],
 ];

export const defaultGallery = originals.map(([id, category, title], order) => ({
  image: typeof id === "number" ? "/gallery/" + id + ".webp" : "/team/" + id + ".webp",
  category, title, order, hidden: false,
}));
