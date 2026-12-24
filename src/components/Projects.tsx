import { memo, type CSSProperties } from "react";
import { Github, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import CardPile from "@/components/CardPile";
import { projects } from "@/data/projects";

// Panel colours cycle in order; ink text stays readable on every one of them
const panelColors = ["bg-leaf", "bg-sun", "bg-sky", "bg-lilac", "bg-tangerine"];

// Data strings use middle dots as separators; show them as a normal sentence
const readable = (text: string) => text.replaceAll(" · ", ", ");

function Projects() {
  return (
    <section className="section-inner">
      <h2 className="section-title">Selected work</h2>
      <p className="section-lead">
        Applied computer vision models, end-to-end data pipelines, and AI engineering projects.
      </p>

      <CardPile count={projects.length} className="mt-14 space-y-8">
        {projects.map((project, index) => (
          <li
            key={project.id}
            style={{ "--i": index } as CSSProperties}
            className={`rounded-[2.5rem] lg:flex lg:items-center ${panelColors[index % panelColors.length]}`}
          >
            <div className="grid w-full gap-8 p-5 sm:p-8 lg:grid-cols-2 lg:items-center lg:gap-12">
              {/* Cover: a second, decorative link to the case study */}
              <Link
                href={`/projects/${project.id}`}
                aria-hidden="true"
                tabIndex={-1}
                className={`group relative block aspect-[16/10] overflow-hidden rounded-[1.75rem] bg-ink ${index % 2 === 1 ? "lg:order-2" : ""}`}
              >
                {project.image ? (
                  <>
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 767px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-glide group-hover:scale-[1.06]"
                    />
                    {project.isConceptualImage && (
                      <span className="absolute right-3 top-3 z-10 rounded-full bg-ink/85 px-3 py-1 text-xs font-medium text-paper">
                        Conceptual preview
                      </span>
                    )}
                  </>
                ) : (
                  <span className="absolute inset-0 flex items-center justify-center p-8 text-center font-display text-5xl font-extrabold text-paper">
                    {project.highlight?.value ?? project.title}
                  </span>
                )}

                {/* Arrow bubble pops in over the cover on hover; the button below is the real link */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-4 right-4 z-10 grid h-14 w-14 scale-50 place-items-center rounded-full bg-paper text-ink opacity-0 transition-[scale,opacity] duration-500 ease-pop group-hover:scale-100 group-hover:opacity-100"
                >
                  <ArrowUpRight className="h-6 w-6" />
                </span>
              </Link>

              <div className="min-w-0 px-2 pb-3 lg:px-4 lg:pb-0">
                <p className="font-semibold">{readable(project.category)}</p>
                <h3 className="mt-3 text-3xl font-extrabold leading-[1.02] tracking-tight sm:text-4xl">
                  {project.title}
                </h3>
                <p className="mt-4 text-lg leading-relaxed">{project.subtitle}</p>

                {project.highlight && (
                  <p className="mt-6">
                    <span className="block font-display text-5xl font-extrabold leading-none tracking-tight">
                      {project.highlight.value}
                    </span>
                    <span className="mt-2 block font-semibold">{readable(project.highlight.label)}</span>
                  </p>
                )}

                <p className="mt-6 text-sm font-medium leading-relaxed">
                  <span className="sr-only">Technologies used: </span>
                  {project.technologies.join(", ")}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/projects/${project.id}`}
                    className="btn bg-ink text-paper hover:bg-black"
                    aria-label={`View Case Study: ${project.title}`}
                  >
                    <span>View case study</span>
                    <span className="btn-icon bg-paper text-ink">
                      <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </Link>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="grid h-[3.25rem] w-[3.25rem] place-items-center rounded-2xl bg-paper text-ink transition-[background-color,rotate,scale] duration-300 ease-pop hover:-rotate-6 hover:scale-110 hover:bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ink"
                      aria-label={`View source code for ${project.title} on GitHub`}
                      title={`View source code for ${project.title} on GitHub`}
                    >
                      <Github className="h-6 w-6" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </li>
        ))}
      </CardPile>
    </section>
  );
}

export default memo(Projects);
