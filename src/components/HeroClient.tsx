'use client';

import { useEffect, useRef, useState } from "react";
import Navigation from "@/components/Navigation";
import ScrollToTop from "@/components/ScrollToTop";
import HeroScene from "@/components/HeroScene";

interface HeroClientProps {
  children: React.ReactNode;
}

// Largest first, so each smaller and lighter ring sits on top
const LENS_RINGS = [
  { color: "#FF8438", size: "w-[210vw] stage:w-[88rem]", delay: "0.1s" },
  { color: "#FF9140", size: "w-[150vw] stage:w-[62rem]", delay: "0.2s" },
  { color: "#FFA04A", size: "w-[96vw] stage:w-[38rem]", delay: "0.3s" },
];

export default function HeroClient({ children }: HeroClientProps) {
  const heroRef = useRef<HTMLElement>(null);
  // Ambient character motion waits until the page is idle, so it never competes with loading
  const [alive, setAlive] = useState(false);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    // requestIdleCallback is missing in Safari, so fall back to a short timer there
    const hasIdle = typeof window.requestIdleCallback === "function";
    const startAmbient = () => setAlive(true);
    const idleId = hasIdle
      ? window.requestIdleCallback(startAmbient, { timeout: 2000 })
      : window.setTimeout(startAmbient, 1200);

    const stop = () => {
      if (hasIdle) window.cancelIdleCallback(idleId);
      else window.clearTimeout(idleId);
    };

    // Reduced motion: the CSS leaves the hero still, so no listeners are needed
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return stop;

    // Scroll parallax. Progress is a 0-1 ratio of the hero's own height, so zoom does not change it.
    let heroHeight = 1;
    let progress = -1;
    let scrollFrame = 0;
    const applyScroll = () => {
      scrollFrame = 0;
      const next = Math.min(1, Math.max(0, window.scrollY / heroHeight));
      if (next === progress) return;
      progress = next;
      hero.style.setProperty("--hero-p", next.toFixed(3));
    };
    const onScroll = () => {
      if (!scrollFrame) scrollFrame = window.requestAnimationFrame(applyScroll);
    };
    const resizeObserver = new ResizeObserver(() => {
      heroHeight = hero.offsetHeight || 1;
      applyScroll();
    });
    resizeObserver.observe(hero);
    window.addEventListener("scroll", onScroll, { passive: true });

    // The character looks and leans toward a mouse pointer (-1 to 1 on each axis)
    let look = { x: 0, y: 0 };
    let pointerFrame = 0;
    const applyPointer = () => {
      pointerFrame = 0;
      hero.style.setProperty("--hero-look-x", look.x.toFixed(3));
      hero.style.setProperty("--hero-look-y", look.y.toFixed(3));
    };
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      look = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: (event.clientY / window.innerHeight) * 2 - 1,
      };
      if (!pointerFrame) pointerFrame = window.requestAnimationFrame(applyPointer);
    };
    const onPointerLeave = () => {
      look = { x: 0, y: 0 };
      if (!pointerFrame) pointerFrame = window.requestAnimationFrame(applyPointer);
    };
    hero.addEventListener("pointermove", onPointerMove, { passive: true });
    hero.addEventListener("pointerleave", onPointerLeave);

    return () => {
      stop();
      resizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      hero.removeEventListener("pointermove", onPointerMove);
      hero.removeEventListener("pointerleave", onPointerLeave);
      if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
      if (pointerFrame) window.cancelAnimationFrame(pointerFrame);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-paper text-ink selection:bg-sun selection:text-ink">
      <Navigation />
      <ScrollToTop />

      <main id="main-content" className="relative">
        {/* HERO SECTION — statement, name and one character */}
        <section
          ref={heroRef}
          id="home"
          className={`relative min-h-[100svh] flex flex-col bg-tangerine pt-32 stage:pt-[7rem] overflow-hidden ${alive ? "hero-alive" : ""}`}
        >
          {/* Background: flat rings closing in on the character, like a lens finding focus */}
          <div className="hero-lens absolute inset-0 pointer-events-none" aria-hidden="true">
            {LENS_RINGS.map((ring) => (
              <div
                key={ring.color}
                className={`absolute left-1/2 bottom-[11rem] aspect-square -translate-x-1/2 translate-y-1/2 ${ring.size}`}
              >
                <div className="anim-focus w-full h-full rounded-full" style={{ backgroundColor: ring.color, animationDelay: ring.delay }} />
              </div>
            ))}
          </div>

          <div className="hero-text relative my-auto w-full px-5 text-center">
            <h1 className="hero-title">
              <span className="anim-line block">Mohammad</span>{" "}
              <span className="anim-line block [animation-delay:0.12s]">Raihan Rabbani</span>
            </h1>
            <p className="mt-6 mx-auto max-w-[44rem] stage:max-w-[56rem] text-balance text-lg sm:text-2xl font-medium leading-snug">
              AI engineer teaching machines to see, from leaf disease to road damage. Open to internships.
            </p>
          </div>

          <div className="hero-character relative z-10 mx-auto w-[min(80vw,22rem)] stage:w-[23rem] pt-4 stage:pt-0">
            <div className="hero-lean">
              <div className="anim-rise">
                <HeroScene />
              </div>
            </div>
          </div>

          {/* Ground wave that hands over to the next (cream) section */}
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="relative block w-full h-20 stage:h-[6rem] -mt-14 stage:-mt-[4.5rem]"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M0 56C180 4 330 6 520 42C700 76 850 78 1030 38C1190 4 1320 10 1440 40V120H0Z" fill="#2FA866" />
            <path d="M0 96C220 56 420 60 640 88C860 114 1100 112 1440 72V120H0Z" fill="#FFF6E8" />
          </svg>
        </section>

        {/* SECTIONS — server-rendered children */}
        {children}
      </main>
    </div>
  );
}
