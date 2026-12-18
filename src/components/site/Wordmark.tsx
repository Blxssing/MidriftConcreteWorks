import { cn } from "@/lib/utils";

/**
 * The single source of truth for how "Midrift Concrete Works" is typeset:
 * Archivo 800, semi-condensed caps. Static (no entrance or sheen animation).
 * `animate` is accepted for backwards compatibility and ignored.
 */
export function Wordmark({
  size = "md",
  stacked = false,
  className,
}: {
  size?: "sm" | "md" | "lg" | "xl";
  stacked?: boolean;
  animate?: boolean;
  className?: string;
}) {
  const scale = {
    sm: "text-[15px] min-[400px]:text-[17px] sm:text-[19px] lg:text-[21px]",
    md: "text-[22px] sm:text-[26px] md:text-[28px]",
    lg: "text-[32px] md:text-[40px]",
    xl: "text-[40px] sm:text-6xl md:text-7xl",
  }[size];

  return (
    <span className={cn("wordmark", !stacked && "whitespace-nowrap", scale, className)}>
      Midrift{stacked ? <br /> : " "}
      <span className="text-current">Concrete Works</span>
    </span>
  );
}
