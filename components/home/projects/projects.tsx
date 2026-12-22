import { Suspense } from "react";
import { PROJECTS } from "@/data/projects";
import { PortfolioWidth } from "@/components/home/shared/portfolio-width";
import { ProjectDrive, ProjectSelection } from "./project-drive";

export function Projects(): React.JSX.Element {
  return (
    <section
      id="projects"
      aria-labelledby="drive-title"
      data-surface="ink"
      className="relative isolate overflow-clip bg-night py-projects text-chalk last:min-h-last-section"
    >
      <PortfolioWidth>
        <Suspense
          fallback={<ProjectDrive projects={PROJECTS} active={PROJECTS[0]} shell={false} />}
        >
          <ProjectSelection projects={PROJECTS} />
        </Suspense>
      </PortfolioWidth>
    </section>
  );
}
