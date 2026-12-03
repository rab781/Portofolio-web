import { memo } from "react";
import { Trophy } from "lucide-react";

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
    title: "1st Place, Most Innovative Student Organization Category",
    event: "National Abdidaya Ormawa, Kemdikbudristek",
    year: "2025",
    desc: "Competed against university teams nationwide in community empowerment programs, designing an innovative, high-impact, and sustainable solution.",
  },
];

const languages = [
  { name: "Indonesian", level: "Native / Bilingual Proficiency" },
  { name: "English", level: "Professional Working Proficiency (TOEFL: 500)" },
];

function Education() {
  return (
    <section className="section-inner">
      <h2 className="section-title">Education and achievements</h2>

      <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="reveal lg:col-span-7">
          <h3 className="text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-4xl">
            {education.degree}
          </h3>
          <p className="mt-3 text-lg font-semibold">
            {education.institution}, {education.faculty}
          </p>
          <p className="mt-1 text-lg">{education.period}</p>

          <dl className="mt-10">
            <dt className="font-semibold">Cumulative GPA</dt>
            <dd className="mt-1 font-display text-6xl font-extrabold leading-none tracking-tight sm:text-7xl">
              {education.gpa}
            </dd>
          </dl>

          <h4 className="mt-10 text-xl font-extrabold">Relevant coursework</h4>
          <ul className="mt-3 grid gap-x-8 gap-y-2 text-lg sm:grid-cols-2">
            {education.coursework.map((course) => (
              <li key={course}>{course}</li>
            ))}
          </ul>

          <h4 className="mt-10 text-xl font-extrabold">Languages</h4>
          <ul className="mt-3 space-y-2 text-lg">
            {languages.map((lang) => (
              <li key={lang.name}>
                <strong className="font-bold">{lang.name}:</strong> {lang.level}
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal space-y-6 [--i:2] lg:col-span-5">
          {achievements.map((item) => (
            <article key={item.title} className="rounded-[2rem] bg-sun p-7 sm:p-10">
              <div className="flex items-center justify-between gap-4">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-ink text-sun">
                  <Trophy className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="font-display text-3xl font-extrabold">{item.year}</span>
              </div>
              <h3 className="mt-8 text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-4xl">
                {item.title}
              </h3>
              <p className="mt-4 text-lg font-semibold">{item.event}</p>
              <p className="mt-4 text-lg leading-relaxed">{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(Education);
