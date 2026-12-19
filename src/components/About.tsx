import type { CSSProperties } from "react";
import { FileDown } from "lucide-react";
import MagneticPortrait from "@/components/MagneticPortrait";
import { projects } from "@/data/projects";

const stats = [
  { value: String(projects.length), label: "case studies" },
  { value: "3.89", label: "GPA out of 4.00" },
  { value: "16", label: "AI lab courses led" },
];

export default function About() {
  return (
    <section className="section-inner grid gap-14 lg:grid-cols-12 lg:items-end lg:gap-16">
      <div className="lg:col-span-8">
        <h2 className="section-title !text-[length:clamp(2.5rem,1rem+3.4vw,4.25rem)]">
          Turning computer vision and data research into working systems.
        </h2>

        <div className="reveal mt-8 max-w-2xl space-y-5 text-lg leading-relaxed sm:text-xl">
          <p>
            I am <strong className="font-bold">Mohammad Raihan Rabbani</strong>, a 7th-semester Information Systems undergraduate at{" "}
            <strong className="font-bold">Universitas Jember</strong> focusing on Artificial Intelligence, Computer Vision, and Data Engineering.
          </p>
          <p>
            As Head of the Practicum Assistant Division at the AI Laboratory, I coordinate 16 technical courses including Machine Learning, Deep Learning, and Data Mining while mentoring students on applied AI builds.
          </p>
        </div>

        <ul className="mt-12 flex flex-wrap gap-x-14 gap-y-8">
          {stats.map((stat, index) => (
            <li key={stat.label} className="reveal" style={{ "--i": index } as CSSProperties}>
              <span className="block font-display text-6xl font-extrabold leading-none tracking-tight sm:text-7xl">
                {stat.value}
              </span>
              <span className="mt-2 block font-medium">{stat.label}</span>
            </li>
          ))}
        </ul>

        <div className="reveal mt-12">
          <a
            href="/CV - Mohammad Raihan Rabbani.pdf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download CV (PDF), opens in a new tab"
            className="btn bg-ink text-paper hover:bg-black"
          >
            <span>Download CV (PDF)</span>
            <span className="btn-icon bg-sun text-ink">
              <FileDown className="h-5 w-5" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>

      {/* Studio portraits that take turns, each head rising out of a colour circle */}
      <div className="reveal mx-auto w-full max-w-sm [--i:2] lg:col-span-4">
        <MagneticPortrait />
      </div>
    </section>
  );
}
