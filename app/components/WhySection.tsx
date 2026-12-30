import WhyBiozest from "./WhyBiozest";
import { getSection, getSettings } from "@/lib/data";

export default async function WhySection() {
  const [c, { phone1 }] = await Promise.all([getSection("why"), getSettings()]);
  return <WhyBiozest c={c} phone={phone1} />;
}
