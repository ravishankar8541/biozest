import { useId, type ReactNode } from "react";

// Sharpen the displayed pack lightly without recompressing the source JPEG.
export default function PackClarity({ children }: { children: ReactNode }) {
  const id = useId();
  return (
    <>
      <defs>
        <filter id={id} colorInterpolationFilters="sRGB">
          <feConvolveMatrix order="3" kernelMatrix="0 -1 0 -1 16 -1 0 -1 0" divisor="12" preserveAlpha />
        </filter>
      </defs>
      <g filter={"url(#" + id + ")"}>{children}</g>
    </>
  );
}
