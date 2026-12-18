import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type SectionNavItem = { id: string; label: string };

const smooth = (): ScrollBehavior =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

/**
 * Sticky, section-aware sub-navigation (jump links).
 * Highlights the section in view and scrolls to it, leaving room for the
 * sticky header + this bar. Plain anchor links, so it works without JS.
 */
export function SectionNav({
  items,
  className,
  label = "On this page",
}: {
  items: SectionNavItem[];
  className?: string;
  label?: string;
}) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const barRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const nodes = items
      .map((i) => document.getElementById(i.id))
      .filter((n): n is HTMLElement => Boolean(n));
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 },
    );
    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, [items]);

  // Keep the active link in view when the bar scrolls sideways.
  useEffect(() => {
    const list = listRef.current;
    const el = list?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!list || !el) return;
    const left = el.offsetLeft - list.clientWidth / 2 + el.clientWidth / 2;
    list.scrollTo({ left, behavior: smooth() });
  }, [active]);

  const go = (id: string) => (e: React.MouseEvent) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const barBottom = barRef.current?.getBoundingClientRect().bottom ?? 0;
    const top = el.getBoundingClientRect().top + window.scrollY - Math.max(barBottom, 0) - 8;
    window.scrollTo({ top, behavior: smooth() });
    history.replaceState(null, "", `#${id}`);
    setActive(id);
  };

  return (
    <nav
      ref={barRef}
      aria-label={label}
      className={cn(
        "sticky top-14 z-30 border-b border-hairline bg-background/95 backdrop-blur sm:top-16 lg:top-20 print:hidden",
        className,
      )}
    >
      <ul
        ref={listRef}
        className="mx-auto flex max-w-[1280px] gap-1 overflow-x-auto px-4 py-2 [scrollbar-width:none] sm:px-8 lg:justify-center lg:px-10 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <li key={item.id} className="shrink-0">
            <a
              href={`#${item.id}`}
              data-id={item.id}
              onClick={go(item.id)}
              aria-current={active === item.id ? "location" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center rounded-[4px] px-4 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
                active === item.id
                  ? "bg-ink text-ink-foreground"
                  : "text-muted-foreground hover:bg-concrete hover:text-foreground",
              )}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
