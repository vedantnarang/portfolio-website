import { PortfolioWidth } from "@/components/home/shared/portfolio-width";
import { SectionHeading } from "@/components/home/shared/section-heading";
import { ContributionGraph } from "./contribution-graph";
import { Facts } from "./facts";

export function About(): React.JSX.Element {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      data-surface="sand"
      className="py-section text-chalk last:min-h-last-section"
    >
      <PortfolioWidth>
        <SectionHeading id="about-heading" lead="Who" muted="I am" />
        <div className="grid grid-cols-1 items-start gap-about-gap wide:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
          <div data-reveal-group className="max-w-biography text-body-large">
            <p>
              I’m a full-stack developer who builds web applications with the MERN stack and Next.js.
              Most of my work sits behind the interface: RESTful APIs, authentication flows, scrapers
              and data pipelines, and the workflows that hold an application together.
            </p>
            <p className="mt-paragraph">
              I joined Square Yards in Gurugram as a software development intern and stayed on full-time.
              I work on the backend of an AI image generation product for interior designers. I’m
              interested in full-stack, backend, and data-driven roles.
            </p>
            {process.env.NODE_ENV === "development" && (
              <div className="mt-sample rounded-xl border border-dashed border-rule px-4 py-3.5 text-tone">
                <span className="mb-2 inline-block rounded-full border border-rule px-2 py-1 align-middle text-tag leading-none font-medium">
                  Sample copy, to be replaced
                </span>
                <p>
                  Away from work I follow football closely, which is how Flickstat started: I wanted match
                  and player numbers in one place, so I built it. I like projects that begin with a
                  question I actually want answered.
                </p>
              </div>
            )}
          </div>
          <Facts />
        </div>
        <ContributionGraph />
      </PortfolioWidth>
    </section>
  );
}
