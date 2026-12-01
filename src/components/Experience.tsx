'use client';

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Head of Practicum Assistant Division",
    org: "Artificial Intelligence Laboratory · Universitas Jember",
    period: "Jan 2025 - Present",
    desc: "Coordinated practicum execution for 16 core courses including Machine Learning, Deep Learning, and Data Mining. Led a team of assistants, managed teaching standards, and provided technical mentoring for new staff.",
    tags: ["Management", "Leadership", "Technical Mentoring"],
  },
  {
    role: "Head of Strategic Studies & Action",
    org: "Student Executive Board (BEM Fasilkom) · Universitas Jember",
    period: "Dec 2025 - Present",
    desc: "Led the division in formulating strategic issue studies and organizational stance statements. Managed staff performance to achieve impactful work programs and advocated for student and socio-political issues.",
    tags: ["Strategic Leadership", "Public Advocacy", "Team Management"],
  },
  {
    role: "Publication & Documentation Staff",
    org: "Artificial Intelligence Laboratory · Universitas Jember",
    period: "Jan 2024 - Dec 2024",
    desc: "Managed lab branding through social media and campus communication channels to increase student awareness. Provided visual and documentation support for workshops and seminars.",
    tags: ["Branding", "Social Media", "Event Support"],
  },
  {
    role: "Student Advocacy & Welfare Staff",
    org: "Student Executive Board (BEM Fasilkom) · Universitas Jember",
    period: "Jan 2024 - Dec 2024",
    desc: "Bridged communication between students and the dean's office regarding academic and facility issues. Handled student complaints responsively and provided tactical solutions for administrative problems.",
    tags: ["Student Advocacy", "Problem Solving", "Communication"],
  },
];

export default function Experience() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="container-width px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-16 md:mb-20"
        >
          <div className="p-4 rounded-2xl bg-white border border-gray-200/80 shadow-xs text-[#EA580C]">
            <Briefcase size="1.75rem" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-widest text-[#EA580C] uppercase mb-2">
              Experience &amp; Leadership
            </h2>
            <h3 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#0E0E0C]">
              Journey &amp; Growth
            </h3>
          </div>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Track */}
          <div
            className="absolute left-[0.9375rem] md:left-[50%] top-2 bottom-2 w-px bg-gray-200 md:-translate-x-1/2"
            aria-hidden="true"
          />

          <div className="space-y-12" role="list">
            {experiences.map((exp, idx) => (
              <div
                key={`${exp.role}-${exp.period}`}
                role="listitem"
                className={`relative flex flex-col md:flex-row gap-8 md:gap-0 items-start md:items-center justify-between group ${
                  idx % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline Node */}
                <div
                  className="absolute left-[0.625rem] md:left-[50%] top-6 md:-translate-x-1/2 w-3 h-3 rounded-full bg-[#FF6A1F] ring-4 ring-[#F9FAFB] z-10"
                  aria-hidden="true"
                />

                {/* Content Card */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className={`w-full md:w-[46%] pl-10 md:pl-0 ${
                    idx % 2 === 0 ? "md:text-left" : "md:text-right"
                  }`}
                >
                  <div className="p-7 rounded-2xl bg-white border border-gray-200/80 shadow-xs hover:border-orange-200 transition-colors">
                    <div
                      className={`flex flex-col gap-1.5 mb-3 ${
                        idx % 2 === 0 ? "md:items-start" : "md:items-end"
                      }`}
                    >
                      <span className="inline-block px-3 py-1 rounded-full bg-[#F4F1EA] text-xs font-mono font-semibold text-gray-700">
                        {exp.period}
                      </span>
                      <h4 className="text-xl font-bold text-[#0E0E0C] leading-tight mt-1">
                        {exp.role}
                      </h4>
                      <div className="text-[#EA580C] text-sm font-semibold">
                        {exp.org}
                      </div>
                    </div>

                    <p className="text-gray-600 leading-relaxed text-sm mb-5">
                      {exp.desc}
                    </p>

                    <div
                      className={`flex flex-wrap gap-2 ${
                        idx % 2 === 0 ? "md:justify-start" : "md:justify-end"
                      }`}
                    >
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[0.6875rem] font-mono uppercase tracking-wider font-medium text-gray-600 bg-gray-50 border border-gray-200/70 px-2.5 py-1 rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>

                <div className="hidden md:block w-[46%]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
