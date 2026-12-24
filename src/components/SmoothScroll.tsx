'use client';

import { useEffect } from "react";

/**
 * Eases the steps of a mouse wheel into one continuous movement (Lenis), which scroll-driven
 * effects such as the project pile need to look smooth. Touch screens already scroll that way, so
 * they never download it, and neither do visitors who prefer reduced motion.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const wanted = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!wanted.matches) return;

    let stopped = false;
    let destroy: (() => void) | undefined;
    import("lenis")
      .then(({ default: Lenis }) => {
        if (stopped) return;
        const lenis = new Lenis({ autoRaf: true });
        // Links and buttons keep the browser's own smooth scrolling. A click ends any wheel movement
        // still under way, which would otherwise pull the page back from where the link leads.
        const settle = () => {
          lenis.stop();
          lenis.start();
        };
        document.addEventListener("click", settle, true);
        destroy = () => {
          document.removeEventListener("click", settle, true);
          lenis.destroy();
        };
      })
      // Without it the page simply scrolls the normal way
      .catch(() => {});

    return () => {
      stopped = true;
      destroy?.();
    };
  }, []);

  return null;
}
