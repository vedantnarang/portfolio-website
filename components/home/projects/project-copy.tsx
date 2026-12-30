import type { Project } from "@/data/projects";
import Link from "next/link";
import { action } from "@/components/home/shared/action";
import { cn } from "@/lib/utils";

const CTA = "px-4 py-3 text-base font-semibold @sm:px-5 compact-tv:w-full";
const PRIMARY = cn(
  action(),
  CTA,
  "border-phosphor bg-phosphor text-carbon hover:border-mist hover:bg-mist hover:opacity-100",
);
const SECONDARY = cn(action({ intent: "outline" }), CTA);

export function ProjectCopy({ project }: { project: Project }): React.JSX.Element {
  return (
    <div
      aria-live="polite"
      className="@container min-h-copy-height min-w-0 wrap-anywhere compact-tv:min-h-88 drive:row-start-2 drive:min-h-copy-height-wide drive:pt-12"
    >
      <h3 className="text-project-name text-balance text-phosphor">{project.name}</h3>
      <p className="mt-4 max-w-project-copy leading-[1.55]">{project.summary}</p>
      <p className="mt-3 max-w-project-copy text-sm leading-[1.55] text-tone">
        {project.stack.join(" · ")}
      </p>
      <div className="mt-7 flex flex-wrap gap-2 [--pf-action:var(--disk)]">
        {project.caseStudy && (
          <Link href={project.caseStudy} prefetch={false} className={PRIMARY}>
            Read case study
          </Link>
        )}
        <a
          target="_blank"
          rel="noopener"
          href={project.link.href}
          className={project.caseStudy ? SECONDARY : PRIMARY}
        >
          {project.link.label}
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M2 14 14 2M3 2h11v11" />
          </svg>
        </a>
      </div>
    </div>
  );
}
