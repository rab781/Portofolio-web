'use client';

import { memo, useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring, SpringOptions, UseInViewOptions } from "framer-motion";
import dynamic from "next/dynamic";
import { projects } from "@/data/projects";

// Dynamically import MagneticPortrait — ready for professional photo swap later
const MagneticPortrait = dynamic(() => import("./MagneticPortrait"), { ssr: false });

interface AboutProps {
  hideImage?: boolean;
  triggerAnimation?: boolean;
}

const SPRING_CONFIG: SpringOptions = { damping: 30, stiffness: 100 };
const IN_VIEW_OPTIONS: UseInViewOptions = { once: true, margin: "-10px" };

function NumberCounter({
  value,
  suffix = "",
  decimals = 0,
}: {
  value: number;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, SPRING_CONFIG);
  const isInView = useInView(ref, IN_VIEW_OPTIONS);

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current) {
        const formatted =
          decimals > 0 ? latest.toFixed(decimals) : `${Math.round(latest)}`;
        ref.current.textContent = `${formatted}${suffix}`;
      }
    });
  }, [springValue, suffix, decimals]);

  const initialText =
    decimals > 0 ? `${value.toFixed(decimals)}${suffix}` : `${value}${suffix}`;

  return (
    <span ref={ref} className="tabular-nums">
      {initialText}
    </span>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function About({ hideImage = false, triggerAnimation = false }: AboutProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      animate={triggerAnimation ? "visible" : undefined}
      viewport={{ once: true, margin: "-80px" }}
      className="max-w-7xl mx-auto px-6 py-12 md:px-12 relative"
    >
      <div className={`grid ${hideImage ? "md:grid-cols-1" : "lg:grid-cols-12"} gap-12 lg:gap-16 items-center`}>
        {/* Content Column */}
        <div className={`${hideImage ? "" : "lg:col-span-7"} space-y-10 relative`}>
          <motion.div variants={itemVariants} className="relative z-10">
            <h2 className="text-sm font-bold tracking-widest text-[#EA580C] uppercase mb-4">
              About Me
            </h2>

            <h3 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#111111] leading-[1.1]">
              Turning Computer Vision &amp; Data Research into{" "}
              <span className="text-[#EA580C]">Working Systems.</span>
            </h3>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6 text-lg sm:text-xl text-gray-600 leading-relaxed max-w-2xl">
            <p>
              I am <strong className="text-[#111111] font-semibold">Mohammad Raihan Rabbani</strong>, a 7th-semester Information Systems undergraduate at{" "}
              <strong className="text-[#111111] font-semibold">Universitas Jember</strong> focusing on Artificial Intelligence, Computer Vision, and Data Engineering.
            </p>
            <p className="border-l-2 border-[#FF6A1F] pl-5 text-gray-800 font-medium">
              As Head of the Practicum Assistant Division at the AI Laboratory, I coordinate 12 technical courses including Machine Learning, Deep Learning, and Data Mining while mentoring students on applied AI builds.
            </p>
          </motion.div>

          {/* Verified Stats Grid */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 sm:grid-cols-3 gap-8 pt-8 border-t border-gray-200/80"
          >
            <div>
              <div className="text-4xl sm:text-5xl font-bold text-[#111111] tracking-tight font-mono">
                <NumberCounter value={projects.length} />
              </div>
              <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold mt-2">
                Case Studies
              </div>
            </div>

            <div>
              <div className="text-4xl sm:text-5xl font-bold text-[#111111] tracking-tight font-mono">
                <NumberCounter value={3.89} decimals={2} />
              </div>
              <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold mt-2">
                GPA / 4.00
              </div>
            </div>

            <div>
              <div className="text-4xl sm:text-5xl font-bold text-[#111111] tracking-tight font-mono">
                <NumberCounter value={12} suffix="+" />
              </div>
              <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold mt-2">
                AI Lab Courses Led
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="pt-2">
            <a
              href="/CV - Mohammad Raihan Rabbani.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 text-[#111111] font-bold text-base sm:text-lg hover:text-[#EA580C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A1F] rounded-lg p-1 -m-1"
              aria-label="Download Curriculum Vitae (opens in a new tab)"
            >
              <span className="border-b-2 border-[#111111] group-hover:border-[#EA580C] pb-0.5">
                Download Curriculum Vitae (PDF)
              </span>
              <svg
                className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </motion.div>
        </div>

        {/* Portrait Slot — ready to replace with professional photo later */}
        {!hideImage && (
          <div className="lg:col-span-5 max-w-sm mx-auto w-full">
            <MagneticPortrait />
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default memo(About);
