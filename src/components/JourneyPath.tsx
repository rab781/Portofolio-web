'use client';

import { useEffect, useRef, type ReactNode } from "react";

// Part of the browser, but not yet of TypeScript's own DOM types
declare class ViewTimeline extends AnimationTimeline {
  constructor(options: { subject: Element; axis?: "block" | "inline" });
}

// How far down the screen the tip of the path stays while the visitor scrolls (0 = top, 1 = bottom)
const TIP = 0.62;
const SAMPLES = 80;
// The path is as wide as the circle behind each character: 264 of the 320 units it is drawn on
const WIDTH = 264 / 320;

/**
 * Draws one broad path through every [data-stop] inside it. The tip follows the visitor down the page.
 *
 * The path is measured only when the size changes. Scrolling runs no script: the drawing is handed
 * to the browser as an animation tied to the scroll position (ViewTimeline). Without support for
 * that, or with reduced motion, the whole path is simply there from the start.
 */
export default function JourneyPath({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const path = pathRef.current;
    if (!root || !path) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animation: Animation | undefined;

    const draw = () => {
      animation?.cancel();

      const box = root.getBoundingClientRect();
      const stops = Array.from(root.querySelectorAll<HTMLElement>("[data-stop]"), (stop) => {
        const rect = stop.getBoundingClientRect();
        // The middle of the circle, which sits a little below the middle of the drawing
        return {
          x: rect.left - box.left + rect.width / 2,
          y: rect.top - box.top + rect.height * 0.5625,
          size: rect.width,
        };
      });
      if (!stops.length || !box.height) return;

      // On a wide screen in from the left edge of the page, on a small one from behind the first
      // circle; then down through every stop, and out below the section:
      // the latest roles are still going on
      const first = stops[0];
      const width = first.size * WIDTH;
      const wide = window.matchMedia("(min-width: 1024px)").matches;
      let d = wide ? `M${-box.left - width} ${first.y}H${first.x}` : `M${first.x} ${first.y}`;
      stops.slice(1).forEach((to, index) => {
        const from = stops[index];
        const bend = (to.y - from.y) * 0.55;
        d += `C${from.x} ${from.y + bend} ${to.x} ${to.y - bend} ${to.x} ${to.y}`;
      });
      const last = stops[stops.length - 1];
      d += `Q${last.x} ${box.height} ${box.width / 2} ${box.height + 320}`;
      path.setAttribute("d", d);
      path.style.strokeWidth = `${width}px`;

      if (reduced.matches || !("ViewTimeline" in window)) return;

      // The path is longer where it runs sideways, so scroll distance and drawn length differ.
      // Sampling it keeps the tip at the same height on the screen all the way down.
      const screenHeight = document.documentElement.clientHeight;
      const length = path.getTotalLength();
      const drawn: Keyframe[] = [];
      let previous = 0;
      for (let i = 0; i <= SAMPLES; i++) {
        const point = path.getPointAtLength((length * i) / SAMPLES);
        const progress = (point.y + (1 - TIP) * screenHeight) / (box.height + screenHeight);
        const offset = Math.min(1, Math.max(previous, progress));
        previous = offset;
        drawn.push({ offset, strokeDashoffset: 1 - i / SAMPLES });
      }
      const timeline = new ViewTimeline({ subject: root, axis: "block" });
      path.style.strokeDasharray = "1";
      animation = path.animate(drawn, { timeline, fill: "both" });
    };

    const resizeObserver = new ResizeObserver(draw);
    resizeObserver.observe(root);
    window.addEventListener("resize", draw);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", draw);
      animation?.cancel();
    };
  }, []);

  return (
    <div ref={rootRef} className="relative mt-20">
      <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path ref={pathRef} pathLength={1} className="stroke-sun" />
      </svg>
      {children}
    </div>
  );
}
