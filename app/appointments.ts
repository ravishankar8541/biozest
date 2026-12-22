export const topics = [
  "Oncology medicines", "General medicines", "Infusion solutions",
  "Product sourcing", "Export documentation", "Cold chain planning",
];

export function todayInDelhi() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Kolkata" }).format(new Date());
}
