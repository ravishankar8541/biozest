import ProductCard from "./ProductCard";

const views = [
  { src: "/eutrig/1.png", label: "Eutrig-HP 2000 IU carton, front and back" },
  { src: "/eutrig/xp-hd.webp", label: "Eutrig XP 2000 IU packaging set" },
];

const specs = [
  ["Brand", "Eutrig-HP 2000 IU"],
  ["Strength", "2000 IU"],
  ["Form", "Lyophilized Powder"],
  ["Indicative price", "\u20b9160 per piece"],
  ["Type", "Highly Purified"],
  ["Pharmacopoeia Standard", "IP"],
  ["Storage Condition", "Below 25\u00b0C"],
  ["Prescription", "Prescription (Rx) only"],
  ["Composition", "Human Chorionic Gonadotrophin IP 2000 IU"],
  ["Route of Administration", "Subcutaneous (SC) / Intramuscular (IM)"],
  ["Packaging Type", "Vial (1 vial with solvent ampoule)"],
  ["Uses", "Male Hypogonadism, IVF Support, Ovulation Induction, Infertility Treatment, Cryptorchidism, Pregnancy Support"],
];

export default function Eutrig() {
  return <ProductCard id="eutrig-hp-2000-iu" name="Eutrig-HP 2000 IU Injection"
    views={views} specs={specs} description="Eutrig-HP 2000 IU is a highly purified, lyophilized human chorionic gonadotrophin (HCG) injection for subcutaneous or intramuscular use. It is used in fertility treatment, including ovulation induction and IVF support, and in male hypogonadism and cryptorchidism. The pack contains one vial with a solvent ampoule. Prescription medicine (Rx): use only as directed by a registered medical practitioner. Please confirm pack size, batch expiry and current price with our team before ordering." />;
}
