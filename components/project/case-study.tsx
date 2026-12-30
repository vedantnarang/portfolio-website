import Link from "next/link";
import { PortfolioWidth } from "@/components/home/shared/portfolio-width";
import { action } from "@/components/home/shared/action";
import type { LanguageShare } from "@/data/languages";
import type { ProjectStory } from "@/data/projects";
import { ProjectCover } from "./project-cover";
import { OtherProjects } from "./other-projects";
import { RepoLanguages } from "./repo-languages";
import { ToolList } from "./tool-list";

function StudySection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section data-reveal-group data-stagger-ms="0"
      className="grid grid-cols-1 gap-[clamp(20px,5vw,72px)] border-t border-rule-soft py-[clamp(28px,4vw,48px)] wide:grid-cols-[minmax(0,.42fr)_minmax(0,1fr)]">
      <h2 className="text-[clamp(1.4rem,2.4vw,1.9rem)] leading-[1.1] font-semibold tracking-[-.03em]">
        {title}
      </h2>
      {children}
    </section>
  );
}

function ProjectLink({ project, button = false }: { project: ProjectStory; button?: boolean }) {
  const live = "live" in project;
  const label = live ? project.liveLabel : "GitHub repository";
  const call = live ? "Visit live site" : "View on GitHub";
  return (
    <a href={live ? project.live : project.github} target="_blank" rel="noopener"
      className={button ? action({ intent: "outline", className: "justify-self-start px-5 py-3 text-base" })
        : "portfolio-focus -my-2.5 inline-flex min-h-hit items-center gap-1 text-action hover:underline"}>
      {button ? call : label}
      <svg aria-hidden="true" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M2 14 14 2M3 2h11v11" />
      </svg>
    </a>
  );
}

type CaseStudyProps = { project: ProjectStory; languages: LanguageShare[] };

export function CaseStudy({ project, languages }: CaseStudyProps): React.JSX.Element {
  return (
    <main id="home" tabIndex={-1} className="portfolio-focus wrap-anywhere">
      <PortfolioWidth className="pb-[clamp(56px,8vw,96px)]">
        <article id="top" className="pt-[calc(var(--spacing-header-offset)+clamp(32px,6vh,64px))]">
          <Link href={`/?project=${project.slug}#projects`}
            className="portfolio-focus -mt-2.5 mb-[calc(clamp(28px,5vw,56px)-10px)] inline-flex min-h-hit items-center gap-2 font-medium text-tone hover:text-action">
            <svg viewBox="0 0 12 12" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <path d="M10 6H2M5 3L2 6l3 3" />
            </svg>
            All projects
          </Link>
          <div data-study-intro data-stagger-ms="90">
            <h1 className="mb-[clamp(28px,5vw,56px)] max-w-[15ch] text-[clamp(2.2rem,6.6vw,5.4rem)] leading-[.98] font-[650] tracking-[-.035em]">
              {project.name}
            </h1>
            <dl className="mb-[clamp(28px,4vw,48px)] grid grid-cols-2 gap-5 border-y border-rule py-5 font-medium wide:grid-cols-[repeat(auto-fit,minmax(188px,1fr))] [&_dt]:mb-1 [&_dt]:text-sm [&_dt]:font-normal [&_dt]:text-tone">
              <div><dt>Role</dt><dd>{project.role}</dd></div>
              {"timeline" in project && <div><dt>Timeline</dt><dd>{project.timeline}</dd></div>}
              <div><dt>Type</dt><dd>{project.kind}</dd></div>
              <div><dt>Links</dt><dd><ProjectLink project={project} /></dd></div>
            </dl>
            <ProjectCover slug={project.slug} name={project.name} />
          </div>
          <StudySection title="What I built">
            <p className="max-w-[62ch] text-[1.07rem] leading-[1.65]">{project.overview}</p>
          </StudySection>
          <StudySection title={project.problemTitle}>
            <p className="max-w-[62ch] text-[1.07rem] leading-[1.65]">{project.problem}</p>
          </StudySection>
          {languages.length > 0 && (
            <StudySection title="Languages in the repo">
              <RepoLanguages languages={languages} />
            </StudySection>
          )}
          <StudySection title="Tools I used">
            <ToolList roles={project.roles} />
          </StudySection>
          <StudySection title="How I tackled the hard parts">
            <ul className="border-t border-rule">
              {project.challenges.map(([title, explanation]) => (
                <li key={title} className="border-b border-rule py-4.5">
                  <b className="mb-1.5 block text-lg tracking-[-.01em]">{title}</b>
                  <p className="max-w-[60ch] leading-[1.62] text-chalk/90">{explanation}</p>
                </li>
              ))}
            </ul>
          </StudySection>
          <StudySection title="How it works">
            <ol className="flex flex-col items-start gap-5.5">
              {project.flow.map((step, index) => (
                <li key={step} className="relative max-w-full rounded-lg border border-tone bg-board px-3 py-2 text-[.8rem] font-medium">
                  {step}
                  {index < project.flow.length - 1 && (
                    <svg aria-hidden="true" width="10" height="22" className="absolute top-full left-4.5 stroke-tone" fill="none">
                      <path d="M5 0v21m-5-5 5 5 5-5" />
                    </svg>
                  )}
                </li>
              ))}
            </ol>
          </StudySection>
          <StudySection title="Explore the project">
            <ProjectLink project={project} button />
          </StudySection>
        </article>
        <OtherProjects current={project.slug} />
      </PortfolioWidth>
    </main>
  );
}
