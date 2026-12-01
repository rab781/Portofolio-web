'use client';

import Image from "next/image";
import { ArrowDownRight, FileDown } from "lucide-react";
import Navigation from "@/components/Navigation";
import ScrollToTop from "@/components/ScrollToTop";

interface HeroClientProps {
  children: React.ReactNode;
}

export default function HeroClient({ children }: HeroClientProps) {
  return (
    <div className="relative min-h-screen bg-[#F4F1EA] text-[#0E0E0C] selection:bg-orange-100 selection:text-orange-900">
      <Navigation />
      <ScrollToTop />

      <main id="main-content" className="relative">
        {/* HERO SECTION — normal document flow (zoom-resilient 50%-400%) */}
        <section
          id="home"
          className="relative min-h-[100svh] flex items-center pt-28 pb-16 px-6 sm:px-10 lg:px-16 bg-[#F4F1EA] overflow-hidden"
        >
          {/* Subtle technical grid */}
          <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(#0E0E0C 1px, transparent 1px), linear-gradient(90deg, #0E0E0C 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
            aria-hidden="true"
          />

          <div className="max-w-7xl mx-auto w-full relative z-10 grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Core Identity & CTAs */}
            <div className="lg:col-span-7 space-y-8">
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-gray-200/80 shadow-xs text-xs font-mono tracking-wide text-[#0E0E0C]">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
                <span>Open for AI Engineer Internship · Universitas Jember (Sem 7)</span>
              </div>

              <div className="space-y-4">
                <h1 className="hero-title text-[#0E0E0C] break-words">
                  Mohammad Raihan Rabbani
                </h1>
                <p className="text-xl sm:text-2xl md:text-3xl font-medium text-[#2C2E2A] leading-snug max-w-2xl">
                  AI Engineer — <span className="text-[#EA580C]">Computer Vision</span> &amp; Data Systems
                </p>
              </div>

              <p className="text-base sm:text-lg text-gray-600 max-w-xl leading-relaxed">
                Building YOLOv8 object detectors, CNN classification pipelines, and data-driven software systems from prototype to deployment.
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base bg-[#0E0E0C] text-white font-semibold rounded-full hover:bg-[#EA580C] transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A1F] focus-visible:ring-offset-2"
                >
                  <span>View Selected Work</span>
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="/CV - Mohammad Raihan Rabbani.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base bg-white border border-gray-300 text-[#0E0E0C] font-semibold rounded-full hover:border-[#0E0E0C] transition-colors shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A1F] focus-visible:ring-offset-2"
                >
                  <FileDown className="w-4 h-4 text-[#EA580C]" aria-hidden="true" />
                  <span>Download CV</span>
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center px-5 py-3.5 text-sm sm:text-base text-[#0E0E0C] font-semibold hover:text-[#EA580C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A1F] rounded-full"
                >
                  Get in Touch
                </a>
              </div>
            </div>

            {/* Right Column: "Seeing like a machine" bounding-box motif */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-[4/5] p-5 border border-dashed border-[#FF6A1F]/60 bg-white/60 rounded-2xl">
                {/* Bounding-box corner brackets */}
                <span className="absolute -top-px -left-px w-5 h-5 border-t-2 border-l-2 border-[#FF6A1F] rounded-tl-sm" aria-hidden="true" />
                <span className="absolute -top-px -right-px w-5 h-5 border-t-2 border-r-2 border-[#FF6A1F] rounded-tr-sm" aria-hidden="true" />
                <span className="absolute -bottom-px -left-px w-5 h-5 border-b-2 border-l-2 border-[#FF6A1F] rounded-bl-sm" aria-hidden="true" />
                <span className="absolute -bottom-px -right-px w-5 h-5 border-b-2 border-r-2 border-[#FF6A1F] rounded-br-sm" aria-hidden="true" />

                {/* Top detector label */}
                <div className="absolute -top-3.5 left-4 px-2.5 py-0.5 bg-[#FF6A1F] text-[#0E0E0C] text-[11px] font-mono font-bold tracking-wider uppercase rounded-xs shadow-xs">
                  ai_engineer · 0.97
                </div>

                <div className="relative w-full h-full rounded-xl overflow-hidden bg-gradient-to-b from-[#EDE8DC] to-[#E2DDD0]">
                  <Image
                    src="/cartoon-pose.png"
                    alt="Mohammad Raihan Rabbani illustration"
                    fill
                    sizes="(max-width: 768px) 80vw, 380px"
                    className="object-contain object-bottom pt-4"
                    priority
                  />
                </div>

                {/* Bottom telemetry strip */}
                <div className="absolute -bottom-3.5 right-4 px-3 py-1 bg-[#0E0E0C] text-white text-[11px] font-mono tracking-wider rounded-xs shadow-sm">
                  cv · dl · data_systems
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTIONS — server-rendered children */}
        {children}
      </main>
    </div>
  );
}
