import type { CSSProperties } from "react";
import { getSettings } from "@/lib/data";

export default async function Preloader() {
  const { logo } = await getSettings();
  return (
    <div className="preloader" aria-hidden="true" style={{ "--logo": `url("${logo}")` } as CSSProperties}>
      <div className="preloader-logo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} alt="" />
      </div>
      <span className="preloader-bar" />
    </div>
  );
}
