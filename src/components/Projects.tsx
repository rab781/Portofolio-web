import { memo } from "react";
import { Github, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { projects } from "@/data/projects";

function Projects() {
  const displayedProjects = projects;

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-16">
        <h2 className="text-sm font-bold tracking-widest text-[#EA580C] uppercase mb-3">
          Selected Work
        </h2>
        <h3 className="heading-lg">Case Studies</h3>
        <p className="text-lg sm:text-xl text-gray-600 max-w-2xl">
          Applied computer vision models, end-to-end data pipelines, and AI engineering projects.
        </p>
      </div>

      <div className="space-y-10" role="list">
        {displayedProjects.map((project, index) => (
          <div
            key={project.id}
            role="listitem"
            className="bg-white rounded-2xl border border-gray-200/90 shadow-sm overflow-hidden flex flex-col lg:flex-row min-h-[23.75rem] transition-shadow duration-300 hover:shadow-md"
          >
            {/* Content Left */}
            <div className="flex-1 p-7 sm:p-10 flex flex-col justify-between order-2 lg:order-1 lg:border-r border-gray-100">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <span className="px-3 py-1 bg-[#F4F1EA] text-xs font-mono font-bold uppercase tracking-wider text-[#0E0E0C] rounded-full">
                    {String(index + 1).padStart(2, "0")} · {project.category}
                  </span>
                  {project.highlight && (
                    <span className="text-xs font-mono font-semibold text-[#EA580C]">
                      {project.highlight.value} · {project.highlight.label}
                    </span>
                  )}
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-[#111111] mb-3">
                  {project.title}
                </h3>
                <p className="text-base sm:text-lg text-gray-600 mb-6 leading-relaxed">
                  {project.subtitle}
                </p>

                <div className="flex flex-wrap gap-2" role="list" aria-label="Technologies used">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      role="listitem"
                      className="px-3 py-1 text-xs sm:text-sm font-medium text-gray-700 bg-gray-50 border border-gray-200/70 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-6 mt-8 pt-6 border-t border-gray-100">
                <Link
                  href={`/projects/${project.id}`}
                  className="inline-flex items-center text-base sm:text-lg font-bold text-[#111111] hover:text-[#EA580C] transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A1F] rounded"
                  aria-label={`View Case Study: ${project.title}`}
                >
                  View Case Study
                  <ArrowUpRight className="ml-2 w-5 h-5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </Link>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A1F] rounded-lg p-1"
                    aria-label={`View source code for ${project.title} on GitHub`}
                    title={`View source code for ${project.title} on GitHub`}
                  >
                    <Github size="1.375rem" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            {/* Image Right */}
            <div className="flex-1 bg-[#0E0E0C] relative order-1 lg:order-2 min-h-[15rem] sm:min-h-[18.75rem] lg:min-h-[23.75rem] overflow-hidden">
              <Link
                href={`/projects/${project.id}`}
                aria-hidden="true"
                tabIndex={-1}
                className="block w-full h-full relative group min-h-[15rem] sm:min-h-[18.75rem] lg:min-h-[23.75rem]"
              >
                {project.image ? (
                  <>
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 767px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    {project.isConceptualImage && (
                      <span className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded bg-[#0E0E0C]/85 text-white/90 text-[0.625rem] font-mono uppercase tracking-wider border border-white/15">
                        Conceptual Preview
                      </span>
                    )}
                  </>
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#111111] p-8 text-center text-white">
                    <span className="text-5xl md:text-6xl font-bold tracking-tight">
                      {project.highlight?.value ?? project.title}
                    </span>
                    {project.highlight && (
                      <span className="max-w-xs text-sm uppercase tracking-widest text-gray-400">
                        {project.highlight.label}
                      </span>
                    )}
                  </div>
                )}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default memo(Projects);
