import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, projectMap } from "@/data/projects";
import ProjectClientWrapper from "@/components/ProjectClientWrapper";

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = Object.hasOwn(projectMap, slug) ? projectMap[slug] : undefined;

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.subtitle,
    openGraph: {
      title: `${project.title} — Mohammad Raihan Rabbani`,
      description: project.subtitle,
      images: project.image ? [{ url: project.image }] : undefined,
    },
  };
}

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = Object.hasOwn(projectMap, slug) ? projectMap[slug] : undefined;

  if (!project) {
    notFound();
  }

  return <ProjectClientWrapper project={project} />;
}
