'use client';

import { memo } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award, Trophy, Languages } from "lucide-react";

const education = {
  degree: "Bachelor of Information Systems (S1)",
  institution: "Universitas Jember",
  faculty: "Faculty of Computer Science",
  period: "Aug 2023 – Present · Semester 7",
  gpa: "3.89 / 4.00",
  coursework: [
    "Data Science (A)",
    "Deep Learning (A)",
    "Data Mining (A)",
    "Data Visualization (A)",
    "Database Systems (A)",
  ],
};

const achievements = [
  {
    title: "1st Place — Most Innovative Student Organization Category",
    event: "National Abdidaya Ormawa · Kemdikbudristek",
    year: "2025",
    desc: "Competed against university teams nationwide in community empowerment programs, designing an innovative, high-impact, and sustainable solution.",
  },
];

const languages = [
  { name: "Indonesian", level: "Native / Bilingual Proficiency" },
  { name: "English", level: "Professional Working Proficiency (TOEFL: 500)" },
];

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

function Education() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <h2 className="text-sm font-bold tracking-widest text-[#EA580C] uppercase mb-3">
            Academic Background
          </h2>
          <h3 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#111111]">
            Education &amp; Achievements
          </h3>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-12 gap-8"
        >
          {/* Main Degree Card */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-7 p-8 rounded-2xl bg-white border border-gray-200/80 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-orange-50 text-[#EA580C] shrink-0">
                    <GraduationCap size="1.5rem" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-[#111111]">{education.degree}</h4>
                    <p className="text-[#EA580C] font-semibold text-sm mt-0.5">
                      {education.institution} — {education.faculty}
                    </p>
                    <p className="text-gray-500 text-sm mt-1">{education.period}</p>
                  </div>
                </div>
                <div className="px-3.5 py-2 rounded-xl bg-[#0E0E0C] text-white text-right">
                  <div className="text-[0.625rem] font-mono uppercase tracking-wider text-gray-400">
                    Cumulative GPA
                  </div>
                  <div className="text-lg font-bold font-mono text-[#FF6A1F]">
                    {education.gpa}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100">
                <p className="text-xs font-mono uppercase tracking-wider text-gray-500 mb-3">
                  Relevant Coursework
                </p>
                <div className="flex flex-wrap gap-2">
                  {education.coursework.map((course) => (
                    <span
                      key={course}
                      className="px-3 py-1.5 text-xs font-semibold text-gray-700 bg-gray-50 rounded-lg border border-gray-200/80"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100 flex flex-wrap gap-6">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gray-500">
                <Languages size="1rem" className="text-[#EA580C]" aria-hidden="true" />
                <span>Languages:</span>
              </div>
              {languages.map((lang) => (
                <div key={lang.name} className="text-sm text-gray-700">
                  <strong className="font-semibold text-[#111111]">{lang.name}:</strong>{" "}
                  {lang.level}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Honors & Achievements */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {achievements.map((item) => (
              <div
                key={item.title}
                className="p-8 rounded-2xl bg-[#0E0E0C] text-white border border-gray-800 shadow-sm flex-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#FF6A1F] text-xs font-mono uppercase tracking-wider">
                      <Trophy size="0.875rem" aria-hidden="true" />
                      <span>National Award</span>
                    </div>
                    <span className="font-mono text-xs text-gray-400">{item.year}</span>
                  </div>
                  <h4 className="text-xl font-bold leading-snug mb-2">
                    {item.title}
                  </h4>
                  <p className="text-sm font-medium text-[#FF6A1F] mb-4">
                    {item.event}
                  </p>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-gray-800 flex items-center gap-2 text-xs font-mono text-gray-400">
                  <Award size="0.9375rem" className="text-[#FF6A1F]" aria-hidden="true" />
                  <span>Recognized for national community impact &amp; innovation</span>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default memo(Education);
