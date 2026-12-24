"use client";

import { useState, useEffect, useRef, memo, type CSSProperties } from "react";
import { FileDown, Menu, X } from "lucide-react";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 20);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      const handleEsc = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setIsOpen(false);
          // The focused link disappears with the menu, so hand focus back to the button
          menuButtonRef.current?.focus();
        }
      };
      window.addEventListener("keydown", handleEsc);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleEsc);
      };
    }
  }, [isOpen]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        // A thin band mid-screen, so one section at a time counts. With a tall band, scrolling back
        // a little and on again left the previous section highlighted.
        rootMargin: "-49% 0px -50% 0px",
      }
    );

    const sections = navLinks.map((link) => link.href.substring(1));
    sections.forEach((section) => {
      const element = document.getElementById(section);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="fixed top-4 md:top-5 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex items-start gap-3">
      <nav
        className={`relative flex-1 min-w-0 overflow-hidden transition-all duration-300 rounded-2xl bg-white text-ink ${
          scrolled ? "py-3 shadow-lg" : "py-4"
        }`}
      >
        <div className="relative px-4 lg:px-5">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <a
              href="#home"
              aria-label="RAB. Home"
              className="flex items-center space-x-2 group z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 rounded-lg"
            >
              <span className="text-xl sm:text-2xl font-bold tracking-tight text-ink transition-colors">
                RAB<span className="inline-block text-tangerine transition-transform duration-500 ease-pop group-hover:-translate-y-1 group-hover:scale-125">.</span>
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`nav-link px-3.5 py-2 rounded-xl text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 ${
                      isActive
                        ? "bg-ink text-white"
                        : "text-gray-600 hover:text-ink hover:bg-gray-100/70"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button
                ref={menuButtonRef}
                onClick={() => setIsOpen((prevIsOpen) => !prevIsOpen)}
                className="text-gray-900 p-2 hover:bg-gray-100 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
                aria-label={isOpen ? "Close menu" : "Open menu"}
                title={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
                aria-controls="mobile-menu"
              >
                {isOpen ? (
                  <X size="1.5rem" aria-hidden="true" />
                ) : (
                  <Menu size="1.5rem" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div id="mobile-menu" className="menu-panel lg:hidden border-t border-gray-100 mt-2">
            <div className="px-6 py-4 space-y-1.5">
              {navLinks.map((link, index) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "true" : undefined}
                    style={{ "--i": index } as CSSProperties}
                    className={`menu-link block px-4 py-3 rounded-xl text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 ${
                      isActive
                        ? "bg-ink text-white"
                        : "text-gray-700 hover:text-ink hover:bg-gray-50"
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
          </div>
        )}

        {/* Scroll progress: grows along the bottom edge as the page is read */}
        <span className="nav-progress" aria-hidden="true" />
      </nav>

        <a
          href="/CV - Mohammad Raihan Rabbani.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className={`group hidden xl:flex items-center gap-3 rounded-2xl bg-white pl-5 pr-3 text-sm font-semibold text-ink transition-all duration-300 hover:bg-paper focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ink ${
            scrolled ? "py-3.5 shadow-lg" : "py-[1.125rem]"
          }`}
        >
          Resume
          <span className="grid place-items-center w-8 h-8 rounded-full bg-sun transition-transform duration-500 ease-pop group-hover:-rotate-12 group-hover:scale-110 group-focus-visible:-rotate-12 group-focus-visible:scale-110">
            <FileDown className="w-4 h-4 transition-transform duration-500 ease-pop group-hover:translate-y-0.5" aria-hidden="true" />
          </span>
        </a>
      </div>
    </div>
  );
}

export default memo(Navigation);
