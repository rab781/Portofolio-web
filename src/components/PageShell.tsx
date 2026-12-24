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
// Sections below the first screen are deferred (section-defer): the browser lays them out
// when they come near the viewport. --defer-size is a rough height (phone first, then the
// desktop layout from lg up) that is used only until the real height is known. Projects takes
// more scrolling when its cards pile up, which they do unless reduced motion is on.
export default function PageShell() {
  return (
    <HeroClient>
      <div className="relative z-20">
        {/* About: no rounded edge, the hero wave hands over to it */}
        <div id="about" className="section-shell bg-paper">
          <About />
        </div>

        <div id="experience" className="section-shell section-overlap section-defer [--defer-size:201rem] lg:[--defer-size:128rem] bg-leaf">
          <Experience />
        </div>

        <div id="education" className="section-shell section-overlap section-defer [--defer-size:100rem] lg:[--defer-size:60rem] bg-paper">
          <Education />
        </div>

        <div id="certificates" className="section-shell section-overlap section-defer [--defer-size:43rem] lg:[--defer-size:52rem] bg-sky">
          <Certificates />
        </div>

        <div id="skills" className="section-shell section-overlap section-defer [--defer-size:95rem] lg:[--defer-size:72rem] bg-ink text-paper">
          <Skills />
        </div>

        <div id="projects" className="section-shell section-overlap section-defer [--defer-size:360rem] lg:[--defer-size:240rem] motion-safe:[--defer-size:460rem] motion-safe:lg:[--defer-size:325rem] bg-paper">
          <Projects />
        </div>

        {/* Contact closes the page, so it needs less bottom padding */}
        <div id="contact" className="section-shell section-overlap section-defer [--defer-size:95rem] lg:[--defer-size:55rem] bg-sun !pb-10">
          <Contact />
        </div>
      </div>
    </HeroClient>
  );
}
