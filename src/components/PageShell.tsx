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
// Each wrapper owns its section colour; the components only lay out content.
export default function PageShell() {
  return (
    <HeroClient>
      <div className="relative z-20">
        {/* About: no rounded edge, the hero wave hands over to it */}
        <div id="about" className="section-shell bg-paper">
          <About />
        </div>

        <div id="experience" className="section-shell section-overlap bg-leaf">
          <Experience />
        </div>

        <div id="education" className="section-shell section-overlap bg-paper">
          <Education />
        </div>

        <div id="certificates" className="section-shell section-overlap bg-sky">
          <Certificates />
        </div>

        <div id="skills" className="section-shell section-overlap bg-ink text-paper">
          <Skills />
        </div>

        <div id="projects" className="section-shell section-overlap bg-paper">
          <Projects />
        </div>

        {/* Contact closes the page, so it needs less bottom padding */}
        <div id="contact" className="section-shell section-overlap bg-sun !pb-10">
          <Contact />
        </div>
      </div>
    </HeroClient>
  );
}
