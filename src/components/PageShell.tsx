import HeroClient from "@/components/HeroClient";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Certificates from "@/components/Certificates";
import Education from "@/components/Education";

// Server component: renders all portfolio content directly into SSR/SSG HTML
// so text, links, and contact details are immediately available without JS blocking.
export default function PageShell() {
  return (
    <HeroClient>
      <div className="relative z-20">
        {/* About */}
        <div
          id="about"
          className="section-padding bg-white border-t border-gray-200/70 relative overflow-hidden"
        >
          <About hideImage={false} />
        </div>

        {/* Experience & Leadership */}
        <div
          id="experience"
          className="section-padding bg-[#F9FAFB] relative border-t border-gray-200/70"
        >
          <Experience />
        </div>

        {/* Education & Achievements */}
        <div
          id="education"
          className="section-padding bg-white relative border-t border-gray-200/70"
        >
          <Education />
        </div>

        {/* Certificates carousel */}
        <div
          id="certificates"
          className="section-padding bg-[#F9FAFB] relative border-t border-gray-200/70"
        >
          <Certificates />
        </div>

        {/* Skills */}
        <div
          id="skills"
          className="section-padding bg-white border-t border-gray-200/70"
        >
          <Skills />
        </div>

        {/* Projects */}
        <div
          id="projects"
          className="section-padding bg-[#F4F1EA] border-t border-gray-200/70"
        >
          <Projects />
        </div>

        {/* Contact */}
        <div id="contact" className="bg-[#0E0E0C] text-white">
          <Contact />
        </div>
      </div>
    </HeroClient>
  );
}
