import NavbarClient from "./NavbarClient";
import { getGroups, getSettings } from "@/lib/data";

export default async function Navbar() {
  const [groups, { logo }] = await Promise.all([getGroups(), getSettings()]);
  return <NavbarClient groups={groups.filter(g => g.items.length)} logo={logo} />;
}
