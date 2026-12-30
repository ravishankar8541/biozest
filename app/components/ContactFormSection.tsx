import Appointment from "./Appointment";
import { getSection, getSettings } from "@/lib/data";

export default async function ContactFormSection() {
  const [copy, { phone1 }] = await Promise.all([getSection("contact"), getSettings()]);
  return <Appointment copy={copy} phone={phone1} />;
}
