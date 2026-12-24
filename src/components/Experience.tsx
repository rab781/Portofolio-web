import { journeyCharacters } from "@/components/JourneyCharacters";
import JourneyPath from "@/components/JourneyPath";

// Oldest first: the path leads the visitor from the first role to the current ones.
const roles: {
  role: string;
  org: string;
  period: string;
  desc: string;
  character: keyof typeof journeyCharacters;
}[] = [
  {
    role: "Publication & Documentation Staff",
    org: "Artificial Intelligence Laboratory, Universitas Jember",
    period: "Jan 2024 - Dec 2024",
    desc: "Managed lab branding through social media and campus communication channels to increase student awareness. Provided visual and documentation support for workshops and seminars.",
    character: "photographer",
  },
  {
    role: "Student Advocacy & Welfare Staff",
    org: "Student Executive Board (BEM Fasilkom), Universitas Jember",
    period: "Jan 2024 - Dec 2024",
    desc: "Bridged communication between students and the dean's office regarding academic and facility issues. Handled student complaints responsively and provided tactical solutions for administrative problems.",
    character: "advocate",
  },
  {
    role: "Head of Practicum Assistant Division",
    org: "Artificial Intelligence Laboratory, Universitas Jember",
    period: "Jan 2025 - Present",
    desc: "Coordinated practicum execution for 16 core courses including Machine Learning, Deep Learning, and Data Mining. Led a team of assistants, managed teaching standards, and provided technical mentoring for new staff.",
    character: "labLead",
  },
  {
    role: "Head of Strategic Studies & Action",
    org: "Student Executive Board (BEM Fasilkom), Universitas Jember",
    period: "Dec 2025 - Present",
    desc: "Led the division in formulating strategic issue studies and organizational stance statements. Managed staff performance to achieve impactful work programs and advocated for student and socio-political issues.",
    character: "speaker",
  },
];

export default function Experience() {
  return (
    <section className="section-inner">
      <h2 className="section-title">Experience and leadership</h2>

      <JourneyPath>
        <ol className="relative space-y-20 lg:space-y-28">
          {roles.map((item, index) => {
            const Character = journeyCharacters[item.character];
            const onRight = index % 2 === 1;
            return (
              <li key={item.role} className="grid items-center gap-6 lg:grid-cols-12 lg:gap-12">
                {/* The path runs through the middle of this box */}
                <div
                  data-stop
                  className={`journey-stop w-44 sm:w-56 lg:col-span-5 lg:w-80 lg:justify-self-center ${
                    onRight ? "justify-self-end lg:order-last" : ""
                  }`}
                >
                  <Character />
                </div>
                <div className="journey-card rounded-[2rem] bg-paper p-7 sm:p-10 lg:col-span-7">
                  <p className="font-semibold">{item.period}</p>
                  <h3 className="mt-4 text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-4xl">
                    {item.role}
                  </h3>
                  <p className="mt-3 font-semibold">{item.org}</p>
                  <p className="mt-5 text-lg leading-relaxed">{item.desc}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </JourneyPath>
    </section>
  );
}
