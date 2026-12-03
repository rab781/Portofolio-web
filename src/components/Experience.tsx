import type { CSSProperties } from "react";

// Current roles get large cards; finished roles read as a compact list below.
const currentRoles = [
  {
    role: "Head of Practicum Assistant Division",
    org: "Artificial Intelligence Laboratory, Universitas Jember",
    period: "Jan 2025 - Present",
    desc: "Coordinated practicum execution for 16 core courses including Machine Learning, Deep Learning, and Data Mining. Led a team of assistants, managed teaching standards, and provided technical mentoring for new staff.",
  },
  {
    role: "Head of Strategic Studies & Action",
    org: "Student Executive Board (BEM Fasilkom), Universitas Jember",
    period: "Dec 2025 - Present",
    desc: "Led the division in formulating strategic issue studies and organizational stance statements. Managed staff performance to achieve impactful work programs and advocated for student and socio-political issues.",
  },
];

const earlierRoles = [
  {
    role: "Publication & Documentation Staff",
    org: "Artificial Intelligence Laboratory, Universitas Jember",
    period: "Jan 2024 - Dec 2024",
    desc: "Managed lab branding through social media and campus communication channels to increase student awareness. Provided visual and documentation support for workshops and seminars.",
  },
  {
    role: "Student Advocacy & Welfare Staff",
    org: "Student Executive Board (BEM Fasilkom), Universitas Jember",
    period: "Jan 2024 - Dec 2024",
    desc: "Bridged communication between students and the dean's office regarding academic and facility issues. Handled student complaints responsively and provided tactical solutions for administrative problems.",
  },
];

export default function Experience() {
  return (
    <section className="section-inner">
      <h2 className="section-title">Experience and leadership</h2>

      <ul className="mt-14 grid gap-6 lg:grid-cols-2">
        {currentRoles.map((item, index) => (
          <li
            key={item.role}
            className="reveal rounded-[2rem] bg-paper p-7 sm:p-10"
            style={{ "--i": index } as CSSProperties}
          >
            <p className="font-semibold">{item.period}</p>
            <h3 className="mt-4 text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-4xl">
              {item.role}
            </h3>
            <p className="mt-3 font-semibold">{item.org}</p>
            <p className="mt-5 text-lg leading-relaxed">{item.desc}</p>
          </li>
        ))}
      </ul>

      <ul className="mt-6 divide-y-2 divide-ink/20">
        {earlierRoles.map((item) => (
          <li key={item.role} className="reveal grid gap-3 py-8 md:grid-cols-12 md:gap-8">
            <p className="font-semibold md:col-span-3">{item.period}</p>
            <div className="md:col-span-4">
              <h3 className="text-2xl font-extrabold leading-tight tracking-tight">{item.role}</h3>
              <p className="mt-2 font-semibold">{item.org}</p>
            </div>
            <p className="leading-relaxed md:col-span-5">{item.desc}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
