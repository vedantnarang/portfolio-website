"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Project } from "@/data/projects";
import { DiskLibrary, PAINT } from "./disk-library";
import { ProjectScreen } from "./project-screen";
import { ProjectCopy } from "./project-copy";
import { bindDrive } from "./drive-motion";

interface LibraryProps {
  projects: readonly Project[];
}

export function ProjectSelection({ projects }: LibraryProps): React.JSX.Element {
  const search = useSearchParams();
  const active = projects.find((project) => project.slug === search.get("project")) ?? projects[0];
  return (
    <ProjectDrive projects={projects} active={active} shell={search.get("mode") === "shell"} />
  );
}

export function ProjectDrive({
  projects,
  active,
  shell,
}: LibraryProps & { active: Project; shell: boolean }): React.JSX.Element {
  const root = useRef<HTMLDivElement>(null);
  const motion = useRef<ReturnType<typeof bindDrive> | null>(null);
  const [runId, setRunId] = useState(0);
  useEffect(() => {
    if (!root.current) return;
    const drive = bindDrive(root.current);
    motion.current = drive;
    return () => {
      drive.dispose();
      motion.current = null;
    };
  }, []);

  function navigate(project: Project, terminal: boolean) {
    const url = new URL(window.location.href);
    if (project.slug === projects[0].slug) url.searchParams.delete("project");
    else url.searchParams.set("project", project.slug);
    if (terminal) url.searchParams.set("mode", "shell");
    else url.searchParams.delete("mode");
    if (!url.hash) url.hash = "projects";
    // Next syncs native history with useSearchParams without scrolling the TV away.
    if (url.href !== window.location.href) window.history.pushState(null, "", url);
  }
  function handleLoad(project: Project, terminal: boolean) {
    motion.current?.insert(project.slug);
    setRunId((id) => id + 1);
    navigate(project, terminal);
  }
  return (
    <div className={PAINT[active.slug]}>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-drive" />
      <div
        ref={root}
        className="mx-auto grid max-w-drive grid-cols-1 gap-9 drive:max-w-none drive:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] drive:grid-rows-[auto_auto] drive:gap-x-drive-gap drive:gap-y-0"
      >
        <DiskLibrary
          projects={projects}
          active={active.slug}
          onLoad={(project) => handleLoad(project, false)}
        />
        <ProjectScreen
          projects={projects}
          active={active}
          shell={shell}
          runId={runId}
          onMode={(enabled) => navigate(active, enabled)}
          onLoad={(project) => handleLoad(project, true)}
        />
        <ProjectCopy project={active} />
      </div>
    </div>
  );
}
