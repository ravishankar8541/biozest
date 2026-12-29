import OurReach from "./OurReach";
import { getSection } from "@/lib/data";

export default async function ReachSection() {
  return <OurReach c={await getSection("reach")} />;
}
