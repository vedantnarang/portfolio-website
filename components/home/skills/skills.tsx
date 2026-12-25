import { PortfolioWidth } from "@/components/home/shared/portfolio-width";
import { SectionHeading } from "@/components/home/shared/section-heading";
import { FolderBrowser } from "./folder-browser";
import { FOLDERS } from "./skills-content";
import { ToolSheet } from "./tool-sheet";

export function Skills(): React.JSX.Element {
  return (
    <section id="skills" aria-labelledby="skills-heading" data-surface="paper" className="py-section text-chalk">
      <PortfolioWidth>
        <SectionHeading id="skills-heading" lead="Tools" muted="I use" className="text-center mx-auto" />
        <FolderBrowser sheets={FOLDERS.map((folder) => <ToolSheet key={folder.name} folder={folder} />)} />
      </PortfolioWidth>
    </section>
  );
}
