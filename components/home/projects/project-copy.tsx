import type { Project } from "@/data/projects";
import { action } from "@/components/home/shared/action";
import { cn } from "@/lib/utils";

export function ProjectCopy({ project }: { project: Project }): React.JSX.Element {
  return (
    <div
      aria-live="polite"
      className="min-h-copy-height min-w-0 wrap-anywhere drive:row-start-2 drive:min-h-copy-height-wide drive:pt-10.5"
    >
      <h3 className="text-project-name leading-[1.08] font-[630] tracking-[-.035em] text-balance">
        {project.name}
      </h3>
      <p className="mt-3 max-w-project-copy leading-[1.55]">{project.summary}</p>
      <p className="mt-3 max-w-project-copy text-sm leading-[1.55] text-tone">
        {project.stack.join(" · ")}
      </p>
      <a
        target="_blank"
        rel="noopener"
        href={project.link.href}
        className={cn(
          action(),
          "mt-5 border-phosphor bg-phosphor text-carbon hover:border-mist hover:bg-mist hover:opacity-100 compact-tv:w-full",
        )}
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
  );
}
