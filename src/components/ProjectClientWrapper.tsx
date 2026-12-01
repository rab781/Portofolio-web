"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Github, ExternalLink, CheckCircle } from "lucide-react";
import type { Project } from "@/types/project";
import { projects } from "@/data/projects";

export default function ProjectClientWrapper({ project }: { project: Project }) {
  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const nextProject =
    currentIndex >= 0 ? projects[(currentIndex + 1) % projects.length] : undefined;

  return (
    <article className="min-h-screen bg-[#F4F1EA] text-[#0E0E0C] selection:bg-orange-100 selection:text-orange-900 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10 pt-12 pb-24">
        {/* Back Navigation */}
        <Link
          href="/#projects"
          aria-label="Back to projects list"
          className="group inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 rounded-full text-sm font-bold uppercase tracking-wider hover:border-[#FF6A1F] hover:text-[#EA580C] transition-colors shadow-xs mb-12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A1F]"
        >
          <ArrowLeft size="1rem" className="group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
          Back to Works
        </Link>

        {/* Header Section */}
        <header className="mb-14 relative">
          <div className="flex flex-wrap items-center gap-4 mb-5">
            <span className="px-4 py-1.5 rounded-full border border-gray-300 bg-white text-xs font-mono font-bold tracking-wider text-[#EA580C] uppercase shadow-xs">
              {project.category}
            </span>
            {project.highlight && (
              <span className="text-sm font-mono text-gray-600">
                {project.highlight.value} — {project.highlight.label}
              </span>
            )}
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold text-[#0E0E0C] leading-[1.02] tracking-tight mb-6">
            {project.title}
          </h1>

          <p className="text-xl md:text-2xl text-gray-700 font-normal max-w-3xl leading-relaxed">
            {project.subtitle}
          </p>
        </header>

        {/* Featured Image */}
        <div className="mb-16">
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-lg border border-gray-200 bg-[#0E0E0C]">
            {project.image ? (
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover"
                priority
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#111111] p-8 text-center text-white">
                <span className="text-6xl md:text-8xl font-bold tracking-tight">
                  {project.highlight?.value ?? project.title}
                </span>
                {project.highlight && (
                  <span className="max-w-md text-sm md:text-base uppercase tracking-widest text-gray-400">
                    {project.highlight.label}
                  </span>
                )}
              </div>
            )}
          </div>
          {project.isConceptualImage && (
            <p className="mt-3 text-xs font-mono text-gray-500">
              * Conceptual preview illustration — live deployment screenshots will replace this cover once hosted.
            </p>
          )}
        </div>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-12 gap-10 lg:gap-16">
          {/* Left Column: Narrative (8 cols) */}
          <div className="md:col-span-8 space-y-12">
            {/* The Problem */}
            <section className="bg-white p-8 md:p-10 rounded-2xl border border-gray-200/80 shadow-xs">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0E0E0C] mb-5 flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-[#FF6A1F] text-[#0E0E0C] font-mono font-bold flex items-center justify-center text-sm">
                  01
                </span>
                The Challenge
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                {project.problem}
              </p>
            </section>

            {/* Methodology */}
            <section className="bg-white p-8 md:p-10 rounded-2xl border border-gray-200/80 shadow-xs">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0E0E0C] mb-6 flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-[#0E0E0C] text-white font-mono font-bold flex items-center justify-center text-sm">
                  02
                </span>
                Approach &amp; Methodology
              </h2>

              <div className="space-y-6">
                <p className="text-lg text-gray-800 border-l-4 border-[#FF6A1F] pl-5 py-1 bg-[#F4F1EA]/60 rounded-r-lg">
                  {project.dataOverview}
                </p>

                <div className="grid gap-4">
                  {project.methodology.map((step: string, idx: number) => (
                    <div
                      key={idx}
                      className="flex items-start p-5 bg-[#F9FAFB] rounded-xl border border-gray-200/70"
                    >
                      <span className="flex-shrink-0 w-7 h-7 flex items-center justify-center bg-[#0E0E0C] text-white font-mono text-xs font-bold rounded-full mr-4 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="text-gray-800 text-base sm:text-lg leading-relaxed">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Results */}
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0E0E0C] mb-6 flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-[#FF6A1F] text-[#0E0E0C] font-mono font-bold flex items-center justify-center text-sm">
                  03
                </span>
                Key Outcomes
              </h2>
              <div className="grid sm:grid-cols-2 gap-5">
                {project.results.map((res: string, idx: number) => (
                  <div
                    key={idx}
                    className="bg-[#0E0E0C] text-white p-7 rounded-2xl flex flex-col justify-between h-full shadow-sm border border-gray-800"
                  >
                    <CheckCircle className="text-[#FF6A1F] mb-4 w-6 h-6" aria-hidden="true" />
                    <p className="font-normal text-base sm:text-lg leading-relaxed text-gray-100">{res}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Meta (4 cols) */}
          <div className="md:col-span-4">
            <div className="sticky top-12 space-y-6">
              {/* Tech Stack Card */}
              <div className="bg-white p-7 rounded-2xl border border-gray-200/80 shadow-xs">
                <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-gray-500 mb-5">
                  Technologies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech: string) => (
                    <span
                      key={tech}
                      className="px-3.5 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-sm font-semibold text-gray-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links Card */}
              <div className="bg-white p-7 rounded-2xl border border-gray-200/80 shadow-xs space-y-4">
                <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-gray-500 mb-4">
                  Links &amp; Resources
                </h3>

                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View source code for ${project.title} on GitHub`}
                    className="flex items-center justify-center w-full py-4 px-5 bg-[#0E0E0C] text-white font-bold rounded-xl hover:bg-[#EA580C] transition-colors shadow-xs group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A1F]"
                  >
                    <Github size="1.125rem" className="mr-2.5" aria-hidden="true" />
                    View Codebase
                  </a>
                ) : (
                  <p className="text-sm text-gray-600">
                    Repository is private or academic coursework; methodology and evaluation details are documented above.
                  </p>
                )}

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View live demo for ${project.title}`}
                    className="flex items-center justify-center w-full py-4 px-5 bg-[#FF6A1F] text-[#0E0E0C] font-bold rounded-xl hover:bg-[#EA580C] hover:text-white transition-colors shadow-xs group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A1F]"
                  >
                    <ExternalLink size="1.125rem" className="mr-2.5" aria-hidden="true" />
                    Live Demo
                  </a>
                )}
              </div>

              {/* Next Project */}
              {nextProject && nextProject.id !== project.id && (
                <Link
                  href={`/projects/${nextProject.id}`}
                  className="block p-6 rounded-2xl bg-white border border-gray-200/80 hover:border-[#FF6A1F] transition-colors group"
                >
                  <div className="text-xs font-mono uppercase tracking-wider text-gray-500 mb-1">
                    Next Case Study
                  </div>
                  <div className="flex items-center justify-between gap-2 font-bold text-[#0E0E0C] group-hover:text-[#EA580C] transition-colors">
                    <span>{nextProject.title}</span>
                    <ArrowRight size="1.125rem" className="shrink-0 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </div>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
