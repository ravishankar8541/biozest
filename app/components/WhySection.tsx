import WhyBiozest from "./WhyBiozest";
import { getSection } from "@/lib/data";

export default async function WhySection() {
  return <WhyBiozest c={await getSection("why")} />;
}
