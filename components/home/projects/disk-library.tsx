import type { Project, ProjectSlug } from "@/data/projects";
import { SectionHeading } from "@/components/home/shared/section-heading";
import { cn } from "@/lib/utils";

export const PAINT = {
  flickstat: "[--disk:var(--color-signal)]",
  "ai-study-buddy": "[--disk:var(--color-study)]",
  "shared-wallet": "[--disk:var(--color-wallet)]",
  "face-attendance": "[--disk:var(--color-camera)]",
  "visitor-management": "[--disk:var(--color-visitor)]",
} satisfies Record<ProjectSlug, string>;

export function DiskLibrary({
  projects,
  active,
  onLoad,
}: {
  projects: readonly Project[];
  active: ProjectSlug;
  onLoad: (project: Project) => void;
}): React.JSX.Element {
  return (
    <div className="min-w-0 drive:row-start-1 drive:self-end">
      <SectionHeading
        id="drive-title"
        lead="What I’ve"
        muted="built"
        className="mb-0 text-title-small"
      />
      <p className="mt-3 max-w-instruction leading-normal text-tone">
        Choose a disk to try the demo on the TV.
      </p>
      <div
        role="group"
        aria-label="Load a project"
        className="mt-disk-top flex max-w-disks gap-disk-gap drive:max-w-disks-wide"
      >
        {projects.map((project) => (
          <div key={project.slug} data-disk={project.slug} className="min-w-0 flex-1">
            <button
              type="button"
              aria-pressed={project.slug === active}
              aria-label={`Load ${project.name}`}
              onClick={() => onLoad(project)}
              className={cn(
                "portfolio-focus group relative block min-h-hit w-full cursor-pointer text-carbon after:absolute after:inset-x-0 after:-bottom-3 after:h-0.75 after:scale-x-0 after:bg-phosphor aria-pressed:after:scale-x-100 motion-safe:after:transition-transform",
                PAINT[project.slug],
              )}
            >
              <span
                data-floppy
                aria-hidden="true"
                className={cn(
                  PAINT[project.slug],
                  "relative block aspect-[1/1.04] rounded-[5%] bg-phosphor shadow-floppy [container-type:inline-size] [clip-path:polygon(0_0,90%_0,100%_10%,100%_100%,0_100%)] before:absolute before:inset-[0_18%_63%] before:rounded-b-[6%] before:bg-socket after:absolute after:inset-[85%_4%_10%_91%] after:bg-socket after:shadow-[-82cqw_0_var(--color-socket)] motion-safe:transition-transform motion-safe:duration-300 group-aria-pressed:-translate-y-1.25 motion-safe:group-hover:-translate-y-2.25 motion-safe:group-hover:-rotate-4",
                )}
              >
                <span className="absolute inset-[0_18%_64%_32%] rounded-b-[6%] bg-shutter after:absolute after:inset-[11%_12%_12%_60%] after:bg-socket" />
                <span className="absolute inset-[43%_11%_5%] flex flex-col justify-between rounded-[5%] bg-key px-[5%] py-[6%] text-left text-disk leading-[1.05] font-[750] tracking-[-.035em] compact-disk:before:h-[32%] compact-disk:before:w-3/4 compact-disk:before:border-y-[3cqw] compact-disk:before:border-socket">
                  <span className="compact-disk:hidden">{project.diskLabel}</span>
                  <i className="h-[15%] bg-phosphor" />
                </span>
              </span>
              <span className="mt-2 hidden text-disk-short text-chalk compact-disk:block">
                {project.shortLabel}
              </span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
