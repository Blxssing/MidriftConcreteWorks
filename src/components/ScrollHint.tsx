'use client';

import { useEffect, useState } from 'react';

/**
 * For visitors who don't know there is more below. Shows "Scroll down" at the top of a long page,
 * gives one small peek if nothing happens, and scrolls slowly when tapped.
 * Any touch, wheel or key press hands control straight back.
 */
export default function ScrollHint() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const blocked = () =>
      getComputedStyle(root).overflowY === 'hidden' ||
      getComputedStyle(document.body).overflowY === 'hidden' ||
      // Closed menus often stay in the page, so only a visible one counts.
      [...document.querySelectorAll('dialog[open], [aria-modal="true"]')].some((d) => d.checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) ?? true);
    const check = () => setShow(window.scrollY < 40 && root.scrollHeight > window.innerHeight * 1.25 && !blocked());
    let peek = 0;
    const cancel = () => window.clearTimeout(peek);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      peek = window.setTimeout(() => {
        if (window.scrollY > 0 || blocked()) return;
        window.scrollTo({ top: 90, behavior: 'smooth' });
        peek = window.setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 900);
      }, 5000);
    }
    const inputs = ['pointerdown', 'wheel', 'touchstart', 'keydown'] as const;
    inputs.forEach((e) => window.addEventListener(e, cancel, { passive: true }));
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check, { passive: true });
    // Catches page changes, late content and intro screens closing.
    const timer = window.setInterval(check, 600);
    check();
    return () => {
      cancel();
      window.clearInterval(timer);
      inputs.forEach((e) => window.removeEventListener(e, cancel));
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, []);

  const glide = () => {
    const distance = window.innerHeight * 0.85;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return window.scrollBy(0, distance);
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    let last = window.scrollY;
    let done = 0;
    let stopped = false;
    const inputs = ['wheel', 'touchstart', 'keydown'] as const;
    inputs.forEach((e) => window.addEventListener(e, () => { stopped = true; }, { once: true, passive: true }));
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

  if (!show) return null;
  return (
    <>
      <style>{`.scroll-hint{position:fixed;left:50%;bottom:calc(96px + env(safe-area-inset-bottom));z-index:60;transform:translateX(-50%);display:flex;align-items:center;gap:8px;min-height:48px;padding:0 20px;border:1px solid rgba(255,255,255,.35);border-radius:999px;background:#111;color:#fff;font:600 15px/1 system-ui,sans-serif;white-space:nowrap;cursor:pointer;box-shadow:0 12px 28px -12px rgba(0,0,0,.6)}@media(min-width:768px){.scroll-hint{bottom:24px}}.scroll-hint:focus-visible{outline:3px solid #fff;box-shadow:0 0 0 6px #111}.scroll-hint svg{animation:scroll-hint-bob 1.2s ease-in-out infinite}@keyframes scroll-hint-bob{50%{transform:translateY(4px)}}@media(prefers-reduced-motion:reduce){.scroll-hint svg{animation:none}}`}</style>
      <button type="button" className="scroll-hint" onClick={glide}>
        Scroll down
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </button>
    </>
  );
}
