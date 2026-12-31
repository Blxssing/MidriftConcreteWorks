import { useEffect, useState } from "react";

/**
 * ~2 second welcome intro with Midrift's motto, shown once per browser
 * session. Rendered in the server HTML so it covers the first paint; the
 * inline head script (INTRO_HEAD_SCRIPT) hides it straight away on repeat
 * visits in the same session. Tap or press any key to skip.
 */
export const INTRO_SEEN_KEY = "midrift-intro-seen";

export const INTRO_HEAD_SCRIPT = `try{if(sessionStorage.getItem("${INTRO_SEEN_KEY}")){document.documentElement.setAttribute("data-intro","seen")}}catch(e){}`;

export function SiteIntro() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = !!sessionStorage.getItem(INTRO_SEEN_KEY);
      sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      /* private mode: just play it */
    }
    if (seen) {
      setGone(true);
      return;
    }
    const t = window.setTimeout(() => setGone(true), 2300);
    const skip = () => setGone(true);
    window.addEventListener("keydown", skip, { once: true });
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", skip);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      className="site-intro"
      role="presentation"
      aria-hidden="true"
      onClick={() => setGone(true)}
    >
      <div className="site-intro__inner">
        <p className="site-intro__name">Midrift Concrete Works</p>
        <span className="site-intro__rule" />
        <p className="site-intro__motto">Quality precast concrete. Built for strength.</p>
      </div>
      <p className="site-intro__credit">Website by Enterprise Technologies</p>
    </div>
  );
}
