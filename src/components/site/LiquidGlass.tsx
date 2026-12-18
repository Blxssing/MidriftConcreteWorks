import type { ElementType, ReactNode } from "react";
import type * as React from "react";

/**
 * Plain card surface (the former "liquid glass" effect was retired in the
 * redesign: 4px radius, 1px hairline border, no blur and no animated sheen).
 * Kept so existing imports keep working; prefer plain Tailwind cards.
 */
export function LiquidGlass({
  as,
  className = "",
  sheen = false,
  children,
  ...rest
}: {
  as?: ElementType;
  className?: string;
  sheen?: boolean;
  children?: ReactNode;
} & Record<string, unknown>) {
  const Tag = (as ?? "div") as React.ComponentType<Record<string, unknown>>;
  return (
    <Tag className={`liquid-glass ${sheen ? "liquid-sheen" : ""} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

export default LiquidGlass;
