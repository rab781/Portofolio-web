import type { CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Check, ExternalLink, Github } from "lucide-react";
import type { Project } from "@/types/project";
import { projects } from "@/data/projects";

// Same colour order as the project list on the home page, so a card and its page match
const panelColors = ["bg-leaf", "bg-sun", "bg-sky", "bg-lilac", "bg-tangerine"];

// Data strings use middle dots as separators; show them as a normal sentence
const readable = (text: string) => text.replaceAll(" · ", ", ");

export default function ProjectClientWrapper({ project }: { project: Project }) {
  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const nextIndex = currentIndex >= 0 ? (currentIndex + 1) % projects.length : -1;
  const nextProject = nextIndex >= 0 ? projects[nextIndex] : undefined;
  const color = panelColors[Math.max(currentIndex, 0) % panelColors.length];
  const nextColor = panelColors[Math.max(nextIndex, 0) % panelColors.length];

  return (
    <main id="main-content" className="selection:bg-ink selection:text-paper">
      {/* Header block in the project's colour */}
      <header className={`section-shell !pt-10 lg:!pt-12 ${color}`}>
        <div className="section-inner">
          <Link
            href="/#projects"
            className="link-draw group -mx-1 inline-flex items-center gap-1.5 rounded-sm px-1 pb-0.5 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>Back to selected work</span>
          </Link>

          <p className="mt-12 font-semibold">{readable(project.category)}</p>
          <h1 className="section-title mt-3 max-w-5xl">{project.title}</h1>
          <p className="section-lead max-w-3xl">{project.subtitle}</p>

          {project.highlight && (
            <p className="mt-10">
              <span className="block font-display text-6xl font-extrabold leading-none tracking-tight sm:text-7xl">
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
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View codebase for ${project.title} on GitHub`}
                className="btn bg-ink text-paper hover:bg-black"
              >
                <span>View codebase</span>
                <span className="btn-icon bg-paper text-ink">
                  <Github className="h-5 w-5" aria-hidden="true" />
                </span>
              </a>
            ) : (
              <p className="max-w-xl text-sm font-medium">
                Repository is private or academic coursework; methodology and evaluation details are documented below.
              </p>
            )}

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View live demo for ${project.title}`}
                className="btn bg-paper text-ink hover:bg-white"
              >
                <span>Live demo</span>
                <span className="btn-icon bg-ink text-paper">
                  <ExternalLink className="h-5 w-5" aria-hidden="true" />
                </span>
              </a>
            )}
          </div>

          <div className="mt-14">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] bg-ink">
              {project.image ? (
                <>
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 1280px) 100vw, 1280px"
                    className="object-cover"
                    priority
                  />
                  {project.isConceptualImage && (
                    <span className="absolute right-3 top-3 z-10 rounded-full bg-ink/85 px-3 py-1 text-xs font-medium text-paper">
                      Conceptual preview
                    </span>
                  )}
                </>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center text-paper">
                  <span className="font-display text-6xl font-extrabold tracking-tight md:text-8xl">
                    {project.highlight?.value ?? project.title}
                  </span>
                  {project.highlight && (
                    <span className="max-w-md font-semibold">{readable(project.highlight.label)}</span>
                  )}
                </div>
              )}
            </div>
            {project.isConceptualImage && (
              <p className="mt-3 text-sm font-medium">
                * Conceptual preview illustration — live deployment screenshots will replace this cover once hosted.
              </p>
            )}
          </div>
        </div>
      </header>

      {/* Story block: the challenge, then the approach */}
      <section className="section-shell section-overlap bg-paper">
        <div className="section-inner">
          <h2 className="section-title">The challenge</h2>
          <p className="reveal mt-14 max-w-3xl text-lg leading-relaxed sm:text-xl">{project.problem}</p>

          <h2 className="section-title mt-24">Approach and methodology</h2>
          <p className="reveal mt-14 max-w-3xl text-lg leading-relaxed sm:text-xl">{project.dataOverview}</p>

          <ol className="mt-10 max-w-3xl divide-y-2 divide-ink/20">
            {project.methodology.map((step, idx) => (
              <li key={idx} className="reveal flex items-start gap-5 py-6">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink font-bold text-paper">
                  {idx + 1}
                </span>
                <p className="text-lg leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Outcomes block */}
      <section className="section-shell section-overlap bg-ink text-paper">
        <div className="section-inner">
          <h2 className="section-title">Key outcomes</h2>
          <ul className="mt-14 grid gap-6 sm:grid-cols-2">
            {project.results.map((result, idx) => (
              <li
                key={idx}
                className={`reveal rounded-[2rem] p-7 text-ink sm:p-10 ${color}`}
                style={{ "--i": idx % 2 } as CSSProperties}
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-paper">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-6 text-lg font-medium leading-relaxed">{result}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Next case study, in the next project's colour */}
      {nextProject && nextProject.id !== project.id && (
        <section className={`section-shell section-overlap ${nextColor}`}>
          <div className="section-inner">
            <p className="font-semibold">Next case study</p>
            <h2 className="section-title mt-3">
              <Link
                href={`/projects/${nextProject.id}`}
                className="link-draw group rounded-sm [--link-lift:0.1em] [--link-weight:0.05em] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ink"
              >
                {nextProject.title}
                <span className="ml-4 inline-grid h-[0.8em] w-[0.8em] place-items-center rounded-full bg-ink align-[-0.05em] text-paper">
                  <ArrowRight
                    className="h-[0.4em] w-[0.4em] transition-transform group-hover:translate-x-[0.1em]"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </h2>
          </div>
        </section>
      )}
    </main>
  );
}
