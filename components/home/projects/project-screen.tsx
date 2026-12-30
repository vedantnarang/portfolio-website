import { useLayoutEffect, useRef } from "react";
import type { Project } from "@/data/projects";
import { ProjectDemo } from "./project-demo";
import { ProjectTerminal } from "./project-terminal";

export function ProjectScreen({
  projects,
  active,
  shell,
  onMode,
  onLoad,
  runId,
}: {
  projects: readonly Project[];
  active: Project;
  shell: boolean;
  onMode: (shell: boolean) => void;
  onLoad: (project: Project) => void;
  runId: number;
}): React.JSX.Element {
  const toggle = useRef<HTMLButtonElement>(null);
  const glass = useRef<HTMLDivElement>(null);
  const focusInput = useRef(false);
  useLayoutEffect(() => {
    if (shell && focusInput.current)
      glass.current?.querySelector("input")?.focus({ preventScroll: true });
    focusInput.current = false;
  }, [shell]);

  return (
    <div
      data-computer
      className="relative mx-auto w-full max-w-monitor min-w-0 origin-bottom self-center rounded-shell border-x-5 border-t-4 border-b-10 border-rim border-t-key border-l-key bg-shell px-shell pt-shell text-carbon shadow-shell compact-tv:rounded-2xl compact-tv:border-3 compact-tv:border-b-7 compact-tv:px-2.25 compact-tv:pt-2.25 drive:col-start-2 drive:row-span-2 drive:row-start-1"
      onKeyDown={(event) => {
        if (shell && event.key === "Escape") {
          event.preventDefault();
          onMode(false);
          toggle.current?.focus({ preventScroll: true });
        }
      }}
    >
      <div className="rounded-bezel border-[clamp(6px,1.05vw,14px)] border-rim border-t-steel border-b-key border-l-steel bg-socket p-1">
        <div className="relative overflow-hidden rounded-glass bg-screen bg-glass after:pointer-events-none after:absolute after:inset-0 after:bg-scanlines">
          <div
            ref={glass}
            className="flex h-tv min-h-min flex-col overflow-auto p-glass font-mono text-console leading-[1.45] font-medium text-phosphor compact-tv:h-compact-screen [&_button]:min-h-hit [&_button]:cursor-pointer [&_button]:rounded-md [&_button]:bg-phosphor [&_button]:py-2 [&_button]:font-[650] [&_button]:text-carbon [&_button:hover]:bg-mist motion-safe:[&_button:active]:scale-98 [--pf-action:var(--color-mist)]"
          >
            <div className="flex items-center justify-between gap-2 border-b border-current/30 pb-2.5 text-[.87em]">
              <span className="wrap-anywhere">~/{active.slug}</span>
              <span>{shell ? "Shell" : "Demo"}</span>
            </div>
            <div hidden={shell} className="flex flex-1">
              <ProjectDemo key={`${active.slug}-${runId}`} slug={active.slug} />
            </div>
            <ProjectTerminal projects={projects} active={active} visible={shell} onLoad={onLoad} />
          </div>
        </div>
      </div>
      <div className="flex min-h-19.5 items-center justify-between gap-drive-gap compact-tv:min-h-16.5">
        <button
          ref={toggle}
          type="button"
          aria-pressed={shell}
          onClick={() => {
            focusInput.current = !shell;
            onMode(!shell);
          }}
          className="portfolio-focus flex min-h-hit cursor-pointer items-center justify-center gap-1.5 rounded-lg border-2 border-b-5 border-rim bg-key px-2.5 py-1.5 text-sm font-[650] [--pf-action:var(--color-carbon)] hover:bg-mist aria-pressed:translate-y-0.5 aria-pressed:border-b-2 aria-pressed:bg-phosphor compact-tv:text-xs"
        >
          <span aria-hidden="true" className="font-mono text-sm font-bold">
            &gt;_
          </span>
          Terminal
        </button>
        <div
          data-slot
          aria-hidden="true"
          className="relative h-3.5 max-w-slot flex-1 rounded-sm border-y-3 border-rim bg-carbon before:absolute before:inset-x-[8%] before:inset-y-0.5 before:bg-phosphor"
        />
        <button
          type="button"
          data-drive-sound
          aria-label="Drive sound"
          aria-pressed="false"
          className="portfolio-focus group flex size-hit cursor-pointer items-center justify-center gap-2 rounded-lg hover:bg-key"
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4 fill-none stroke-current stroke-2">
            <path d="M2 7h4l5-4v14l-5-4H2Z" />
            <path className="group-aria-pressed:hidden" d="m14 8 4 4m0-4-4 4" />
            <path className="hidden group-aria-pressed:block" d="M14 7q3 3 0 6m2-9q5 6 0 12" />
          </svg>
          <i
            data-drive-led
            aria-hidden="true"
            className="size-2.5 rounded-full bg-signal outline-2 outline-socket"
          />
        </button>
      </div>
    </div>
  );
}
