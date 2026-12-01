'use client';

import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import Navigation from "@/components/Navigation";
import ScrollToTop from "@/components/ScrollToTop";
import HeroScene from "@/components/HeroScene";

interface HeroClientProps {
  children: React.ReactNode;
}

const POINTER_SPRING = { stiffness: 120, damping: 18 };

// Largest first, so each smaller and lighter ring sits on top
const LENS_RINGS = [
  { color: "#FF8438", size: "w-[210vw] stage:w-[88rem]", delay: "0.1s" },
  { color: "#FF9140", size: "w-[150vw] stage:w-[62rem]", delay: "0.2s" },
  { color: "#FFA04A", size: "w-[96vw] stage:w-[38rem]", delay: "0.3s" },
];

export default function HeroClient({ children }: HeroClientProps) {
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  // Scroll parallax. Progress is a 0-1 ratio, so it is unaffected by zoom.
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduceMotion ? "0%" : "70%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, reduceMotion ? 1 : 0]);
  const characterY = useTransform(scrollYProgress, [0, 1], ["0%", reduceMotion ? "0%" : "-14%"]);
  const characterScale = useTransform(scrollYProgress, [0, 1], [1, reduceMotion ? 1 : 1.18]);
  const lensScale = useTransform(scrollYProgress, [0, 1], [1, reduceMotion ? 1 : 1.35]);

  // The character looks and leans toward a mouse pointer (-1 to 1 on each axis)
  const pointerX = useSpring(useMotionValue(0), POINTER_SPRING);
  const pointerY = useSpring(useMotionValue(0), POINTER_SPRING);
  const lookX = useTransform(pointerX, [-1, 1], [-6, 6]);
  const lookY = useTransform(pointerY, [-1, 1], [-4, 4]);
  const lean = useTransform(pointerX, [-1, 1], [-3, 3]);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    pointerX.set((event.clientX / window.innerWidth) * 2 - 1);
    pointerY.set((event.clientY / window.innerHeight) * 2 - 1);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div className="relative min-h-screen bg-[#FFF6E8] text-[#1E2A26] selection:bg-[#FFD23F] selection:text-[#1E2A26]">
      <Navigation />
      <ScrollToTop />

      <main id="main-content" className="relative">
        {/* HERO SECTION — statement, name and one character */}
        <section
          ref={heroRef}
          id="home"
          onPointerMove={handlePointerMove}
          onPointerLeave={resetPointer}
          className="relative min-h-[100svh] flex flex-col bg-[#FF7A33] pt-32 stage:pt-[7rem] overflow-hidden"
        >
          {/* Background: flat rings closing in on the character, like a lens finding focus */}
          <motion.div style={{ scale: lensScale }} className="absolute inset-0 pointer-events-none" aria-hidden="true">
            {LENS_RINGS.map((ring) => (
              <div
                key={ring.color}
                className={`absolute left-1/2 bottom-[11rem] aspect-square -translate-x-1/2 translate-y-1/2 ${ring.size}`}
              >
                <div className="anim-focus w-full h-full rounded-full" style={{ backgroundColor: ring.color, animationDelay: ring.delay }} />
              </div>
            ))}
          </motion.div>

          <motion.div style={{ y: textY, opacity: textOpacity }} className="relative my-auto w-full px-5 text-center">
            <h1 className="hero-title">
              <span className="anim-line block">Mohammad</span>{" "}
              <span className="anim-line block [animation-delay:0.12s]">Raihan Rabbani</span>
            </h1>
            <p className="mt-6 mx-auto max-w-[44rem] stage:max-w-[56rem] text-balance text-lg sm:text-2xl font-medium leading-snug">
              AI engineer teaching machines to see, from leaf disease to road damage. Open to internships.
            </p>
          </motion.div>

          <motion.div
            style={{ y: characterY, scale: characterScale }}
            className="relative z-10 mx-auto w-[min(80vw,22rem)] stage:w-[23rem] pt-4 stage:pt-0 origin-bottom"
          >
            <motion.div style={{ rotate: lean }} className="origin-bottom">
              <div className="anim-rise">
                <HeroScene lookX={lookX} lookY={lookY} />
              </div>
            </motion.div>
          </motion.div>

          {/* Ground wave that hands over to the next (white) section */}
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="relative block w-full h-20 stage:h-[6rem] -mt-14 stage:-mt-[4.5rem]"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M0 56C180 4 330 6 520 42C700 76 850 78 1030 38C1190 4 1320 10 1440 40V120H0Z" fill="#2FA866" />
            <path d="M0 96C220 56 420 60 640 88C860 114 1100 112 1440 72V120H0Z" fill="#FFFFFF" />
          </svg>
        </section>

        {/* SECTIONS — server-rendered children */}
        {children}
      </main>
    </div>
  );
}
