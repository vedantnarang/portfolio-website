import Link from "next/link";
import { PROJECT_STORIES, type ProjectSlug } from "@/data/projects";

export function OtherProjects({ current }: { current: ProjectSlug }): React.JSX.Element {
  return (
    <nav aria-labelledby="other-projects">
      <h2 id="other-projects" className="mt-[clamp(56px,8vw,112px)] mb-7 text-[clamp(1.8rem,3.6vw,2.8rem)] leading-[1.04] font-semibold tracking-[-.035em]">
        Other projects I’ve built
      </h2>
      <div data-reveal-group data-stagger-ms="90"
        className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-px overflow-hidden rounded-2xl border border-rule bg-rule">
        {PROJECT_STORIES.filter(({ slug }) => slug !== current).map(({ slug, name, kind }) => (
          <Link key={slug} href={`/project/${slug}`}
            className="portfolio-focus group relative flex min-h-[clamp(220px,30vw,360px)] flex-col justify-end bg-paper p-5 hover:bg-raised-alt focus-visible:-outline-offset-4 motion-safe:transition-colors motion-safe:duration-300">
            <svg aria-hidden="true" width="22" height="22" className="absolute top-4.5 right-4.5 stroke-tone group-hover:stroke-action motion-safe:transition-transform motion-safe:duration-350 motion-safe:group-hover:rotate-90">
              <path d="M0 11h22M11 0v22" />
            </svg>
            <b className="text-[1.3rem] tracking-tight">{name}</b>
            <small className="mt-0.5 text-[.9rem] text-tone">{kind}</small>
          </Link>
        ))}
      </div>
    </nav>
  );
}
