import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLanguages } from "@/data/languages";
import { PROJECT_STORIES, type ProjectStory } from "@/data/projects";
import { CaseStudy } from "@/components/project/case-study";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return PROJECT_STORIES.map(({ slug }) => ({ slug }));
}

async function getProject(params: Props["params"]): Promise<ProjectStory> {
  const { slug } = await params;
  return PROJECT_STORIES.find((story) => story.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProject(params);
  return {
    title: { absolute: `${project.name} · Vedant Narang` },
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: Props): Promise<React.JSX.Element> {
  const project = await getProject(params);
  return <CaseStudy project={project} languages={await getLanguages(project.slug)} />;
}
