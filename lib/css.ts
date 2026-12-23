import type { CSSProperties } from "react";

/** Lets a style object carry CSS variables such as "--c" without a cast at every use. */
export function css(
  style: CSSProperties & Record<`--${string}`, string | number>,
): CSSProperties {
  return style;
}
