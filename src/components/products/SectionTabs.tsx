import { useEffect, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";

export type SectionTab = { id: string; label: string };

/**
 * Sticky segmented control for long product pages on phones (Overview · Specs · FAQs).
 * Each segment jumps to its section; all content stays in the page, so nothing
 * is hidden from search engines or screen readers. The active segment follows
 * the scroll position. Arrow keys move between segments.
 *
 * Sits under the site header if it publishes its visible height as
 * `--site-header-offset` on :root; otherwise sticks to the top of the viewport.
 */
export function SectionTabs({ tabs, className }: { tabs: SectionTab[]; className?: string }) {
  const [active, setActive] = useState(tabs[0]?.id ?? "");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const els = tabs.map((t) => document.getElementById(t.id)).filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-120px 0px -55% 0px", threshold: 0 },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [tabs]);

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    setActive(id);
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    el.focus({ preventScroll: true });
  };

  const onKeyDown = (e: KeyboardEvent<HTMLAnchorElement>, index: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (index + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    document.getElementById(`tab-link-${tabs[next]!.id}`)?.focus();
  };

  return (
    <nav
      aria-label="On this page"
      className={cn(
        "sticky top-[var(--site-header-offset,0px)] z-30 border-b border-hairline bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85",
        className,
      )}
    >
      <ul className="mx-auto grid max-w-[1400px] grid-flow-col auto-cols-fr gap-1 px-4 py-2">
        {tabs.map((t, i) => (
          <li key={t.id}>
            <a
              id={`tab-link-${t.id}`}
              href={`#${t.id}`}
              onClick={(e) => {
                e.preventDefault();
                go(t.id);
              }}
              onKeyDown={(e) => onKeyDown(e, i)}
              aria-current={active === t.id ? "location" : undefined}
              className={cn(
                "flex min-h-11 items-center justify-center rounded-[4px] px-2 text-[15px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                active === t.id ? "bg-ink text-ink-foreground" : "text-foreground hover:bg-concrete",
              )}
            >
              {t.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
