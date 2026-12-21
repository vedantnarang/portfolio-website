import { EXPERIENCE } from "@/data/experience";
import { PortfolioWidth } from "@/components/home/shared/portfolio-width";
import { SectionHeading } from "@/components/home/shared/section-heading";
import { CareerHistory } from "./career-history";
import { CareerStage } from "./career-stage";

export function Experience(): React.JSX.Element {
  return (
    <section id="experience" aria-labelledby="career-title" className="py-career">
      <PortfolioWidth>
        <SectionHeading
          id="career-title"
          lead="Where"
          muted="I’ve worked"
          className="mb-3 max-w-career-title"
        />
        <CareerStage labels={EXPERIENCE.map(({ label }) => label)}>
          <CareerHistory />
        </CareerStage>
      </PortfolioWidth>
    </section>
  );
}
