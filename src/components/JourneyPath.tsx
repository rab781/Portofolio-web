'use client';

import { useEffect, useRef, type ReactNode } from "react";

// Part of the browser, but not yet of TypeScript's own DOM types
declare class ViewTimeline extends AnimationTimeline {
  constructor(options: { subject: Element; axis?: "block" | "inline" });
}

// How far down the screen the tip of the path stays while the visitor scrolls (0 = top, 1 = bottom)
const TIP = 0.62;
const SAMPLES = 80;

/**
 * Draws one thick path through every [data-stop] inside it. The tip follows the visitor down the
 * page, with a small ball rolling in front.
 *
 * The path is measured only when the size changes. Scrolling runs no script: the drawing is handed
 * to the browser as an animation tied to the scroll position (ViewTimeline). Without support for
 * that, or with reduced motion, the whole path is simply there from the start.
 */
export default function JourneyPath({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<SVGPathElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const ballRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    const path = pathRef.current;
    const ball = ballRef.current;
    if (!root || !track || !path || !ball) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animations: Animation[] = [];

    const draw = () => {
      animations.forEach((animation) => animation.cancel());
      animations = [];

      const box = root.getBoundingClientRect();
      const stops = Array.from(root.querySelectorAll<HTMLElement>("[data-stop]"), (stop) => {
        const rect = stop.getBoundingClientRect();
        return { x: rect.left - box.left + rect.width / 2, y: rect.top - box.top + rect.height / 2 };
      });
      if (!stops.length || !box.height) return;

      // In from the left edge of the page, down through every stop, and out below the section:
      // the latest roles are still going on
      const first = stops[0];
      let d = `M${-box.left - 80} ${first.y - 140}Q${first.x} ${first.y - 140} ${first.x} ${first.y}`;
      stops.slice(1).forEach((to, index) => {
        const from = stops[index];
        const bend = (to.y - from.y) * 0.55;
        d += `C${from.x} ${from.y + bend} ${to.x} ${to.y - bend} ${to.x} ${to.y}`;
      });
      const last = stops[stops.length - 1];
      d += `Q${last.x} ${box.height} ${box.width / 2} ${box.height + 320}`;
      track.setAttribute("d", d);
      path.setAttribute("d", d);

      if (reduced.matches || !("ViewTimeline" in window)) return;

      // The path is longer where it runs sideways, so scroll distance and drawn length differ.
      // Sampling it keeps the tip at the same height on the screen all the way down.
      const screenHeight = document.documentElement.clientHeight;
      const length = path.getTotalLength();
      const drawn: Keyframe[] = [];
      const rolled: Keyframe[] = [];
      let previous = 0;
      for (let i = 0; i <= SAMPLES; i++) {
        const point = path.getPointAtLength((length * i) / SAMPLES);
        const progress = (point.y + (1 - TIP) * screenHeight) / (box.height + screenHeight);
        const offset = Math.min(1, Math.max(previous, progress));
        previous = offset;
        drawn.push({ offset, strokeDashoffset: 1 - i / SAMPLES });
        rolled.push({ offset, transform: `translate(${point.x}px, ${point.y}px)` });
      }
      const timeline = new ViewTimeline({ subject: root, axis: "block" });
      const options: KeyframeAnimationOptions = { timeline, fill: "both" };
      path.style.strokeDasharray = "1";
      animations = [path.animate(drawn, options), ball.animate(rolled, options)];
      ball.hidden = false;
    };

    const resizeObserver = new ResizeObserver(draw);
    resizeObserver.observe(root);
    window.addEventListener("resize", draw);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", draw);
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  return (
    <div ref={rootRef} className="relative mt-20">
      <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" fill="none" strokeLinecap="round" aria-hidden="true">
        <path ref={trackRef} className="stroke-ink/10 [stroke-width:2.5rem] lg:[stroke-width:4rem]" />
        <path ref={pathRef} pathLength={1} className="stroke-sun [stroke-width:2.5rem] lg:[stroke-width:4rem]" />
      </svg>
      <div ref={ballRef} hidden className="pointer-events-none absolute left-0 top-0" aria-hidden="true">
        <div className="-ml-4 -mt-4 h-8 w-8 rounded-full border-4 border-ink bg-white lg:-ml-6 lg:-mt-6 lg:h-12 lg:w-12" />
      </div>
      {children}
    </div>
  );
}
