import type { CSSProperties, ReactNode } from "react";

type Props = {
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

/** One absolutely placed piece on the 600 by 440 stage. */
export function Box({ x, y, w, h, className, style, children }: Props) {
  return (
    <div className={className} style={{ left: x, top: y, width: w, height: h, ...style }}>
      {children}
    </div>
  );
}

/** A single line of text at a point. */
export function Label({ style, ...props }: Props) {
  return <Box {...props} style={{ whiteSpace: "nowrap", ...style }} />;
}
