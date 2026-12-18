import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Phase = "static" | "hidden" | "shown";

/**
 * Word-by-word reveal for headlines.
 *
 * The text always renders visible on the server, so crawlers, no-JS visitors,
 * slow phones and reduced-motion users get the plain headline. Only after
 * hydration, on a fine-pointer device, and only when the headline starts below
 * the fold, is it hidden and then revealed as it scrolls into view. A headline
 * already on screen at hydration (e.g. the hero H1) is never hidden: no flash,
 * no LCP delay. Words are separated by real spaces so the text reads correctly.
 */
export function KineticText({
  text,
  className,
  as: Tag = "h2",
  delay = 0,
  accentFrom,
  id,
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  delay?: number;
  /** Index of the first word that should be rendered in the accent colour. */
  accentFrom?: number;
  id?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [phase, setPhase] = useState<Phase>("static");
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduce || coarse || !("IntersectionObserver" in window)) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return; // on screen already: never hide it

    setPhase("hidden");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setPhase("shown");
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const animate = phase !== "static";

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        ref.current = node;
      }}
      id={id}
      className={className}
    >
      {words.map((w, i) => {
        const accent = accentFrom !== undefined && i >= accentFrom;
        return (
          <span key={`${w}-${i}`}>
            <span className={cn(animate && "inline-block overflow-hidden align-bottom")}>
              <span
                style={animate ? { transitionDelay: `${Math.min(delay + i * 40, 400)}ms` } : undefined}
                className={cn(
                  animate &&
                    "inline-block transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                  phase === "hidden" && "translate-y-full opacity-0",
                  phase === "shown" && "translate-y-0 opacity-100",
                  accent && "text-accent",
                )}
              >
                {w}
              </span>
            </span>
            {i < words.length - 1 ? " " : null}
          </span>
        );
      })}
    </Tag>
  );
}
