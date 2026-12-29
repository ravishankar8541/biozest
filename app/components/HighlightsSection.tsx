import HealthcareHighlights from "./HealthcareHighlights";
import { getHighlights } from "@/lib/data";

export default async function HighlightsSection() {
  const items = (await getHighlights()).map(i => ({ title: String(i.title ?? ""), description: String(i.description ?? "") }));
  return <HealthcareHighlights items={items} />;
}
