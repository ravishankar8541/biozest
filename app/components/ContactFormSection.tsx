import Appointment from "./Appointment";
import { getSection } from "@/lib/data";

export default async function ContactFormSection() {
  return <Appointment copy={await getSection("contact")} />;
}
