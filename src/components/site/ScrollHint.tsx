import { ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";

const GAP = 16;
const WIDTH = 160;
const HEIGHT = 48;

/** True for links, fields and anything in the page that holds words of its own. */
const hasContent = (el: Element) =>
  !!el.closest("main") &&
  (el.matches("a, button, input, select") ||
    [...el.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && !!n.textContent?.trim()));

/** How far up from the bottom the hint can sit without covering any words, links or buttons. */
function clearSpot() {
  const bar = document.querySelector<HTMLElement>(".mobile-action-bar")?.offsetHeight ?? 0;
  const lowest = bar + GAP;
  const middle = window.innerWidth / 2;
  const covers = (bottom: number) => {
    for (let dx = -WIDTH / 2; dx <= WIDTH / 2; dx += WIDTH / 8) {
      for (let dy = -8; dy <= HEIGHT + 8; dy += 8) {
        const under = document.elementsFromPoint(middle + dx, window.innerHeight - bottom - dy);
        if (under.some(hasContent)) return true;
      }
    }
    return false;
  };
  for (let bottom = lowest; bottom < window.innerHeight * 0.8; bottom += 8) {
    if (!covers(bottom)) return bottom;
  }
  return lowest;
}

/**
 * For visitors who don't know there is more below. Shows "Scroll down" at the top of a long page,
 * gives one small peek if nothing happens, and scrolls slowly when tapped.
 * Any touch, wheel or key press hands control straight back.
 */
export function ScrollHint() {
  const [bottom, setBottom] = useState<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    const blocked = () =>
      getComputedStyle(root).overflowY === "hidden" ||
      getComputedStyle(document.body).overflowY === "hidden" ||
      // Closed menus often stay in the page, so only a visible one counts.
      [...document.querySelectorAll('dialog[open], [aria-modal="true"]')].some(
        (d) => d.checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) ?? true,
      );
    const check = () =>
      setBottom(
        window.scrollY < 40 && root.scrollHeight > window.innerHeight * 1.25 && !blocked()
          ? clearSpot()
          : null,
      );
    let peek = 0;
    const cancel = () => window.clearTimeout(peek);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      peek = window.setTimeout(() => {
        if (window.scrollY > 0 || blocked()) return;
        window.scrollTo({ top: 90, behavior: "smooth" });
        peek = window.setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 900);
      }, 5000);
    }
    const inputs = ["pointerdown", "wheel", "touchstart", "keydown"] as const;
    inputs.forEach((e) => window.addEventListener(e, cancel, { passive: true }));
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check, { passive: true });
    // Catches page changes, late content and intro screens closing.
    const timer = window.setInterval(check, 600);
    check();
    return () => {
      cancel();
      window.clearInterval(timer);
      inputs.forEach((e) => window.removeEventListener(e, cancel));
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  const glide = () => {
    const distance = window.innerHeight * 0.85;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return window.scrollBy(0, distance);
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    let last = window.scrollY;
    let done = 0;
    let stopped = false;
    const inputs = ["wheel", "touchstart", "keydown"] as const;
    inputs.forEach((e) =>
      window.addEventListener(
        e,
        () => {
          stopped = true;
        },
        { once: true, passive: true },
      ),
    );
    const step = () => {
      window.scrollBy(0, 4);
      done += window.scrollY - last;
      const moved = window.scrollY !== last;
      last = window.scrollY;
      if (!stopped && moved && done < distance) requestAnimationFrame(step);
      else root.style.scrollBehavior = previous;
    };
    requestAnimationFrame(step);
  };

  if (bottom === null) return null;
  return (
    <button
      type="button"
      onClick={glide}
      style={{ bottom }}
      className="raised fixed left-1/2 z-30 inline-flex min-h-12 -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-ink px-5 text-[15px] font-semibold text-ink-foreground ring-1 ring-ink-foreground/40 print:hidden"
    >
      Scroll down
      <ArrowDown className="scroll-hint-arrow size-[18px]" aria-hidden="true" />
    </button>
  );
}
