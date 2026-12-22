import { Fragment } from "react";
import { PortfolioWidth } from "@/components/home/shared/portfolio-width";
import { SectionHeading } from "@/components/home/shared/section-heading";
import { SKILL_GROUPS } from "./skills-content";
import { TechHelix } from "./tech-helix";

export function Skills(): React.JSX.Element {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      data-surface="paper"
      className="py-section text-chalk last:min-h-last-section"
    >
      <PortfolioWidth>
        <SectionHeading id="skills-heading" lead="Tools" muted="I use" />
        <div className="grid grid-cols-1 items-center gap-about-gap wide:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)]">
          <div>
            <TechHelix />
            <p className="mt-2.5 text-center text-helix-key text-tone">
              <b className="text-chalk">Bright strand:</b> the JavaScript stack. Other strand:
              everything else I use.
            </p>
          </div>
          <dl data-reveal-group data-stagger-ms="70" className="border-t border-rule text-tone">
            {SKILL_GROUPS.map(({ label, tools }) => (
              <div
                key={label}
                className="grid grid-cols-1 gap-0.5 border-b border-rule py-4.5 wrap-anywhere opening:grid-cols-[var(--spacing-skill-label)_minmax(0,1fr)] opening:gap-4"
              >
                <dt className="pt-0.5 text-nav">{label}</dt>
                <dd className="text-skill">
                  {tools.map(({ name, isHighlighted }, index) => (
                    <Fragment key={name}>
                      {index > 0 && ", "}
                      {isHighlighted ? <b className="font-bold text-chalk">{name}</b> : name}
                    </Fragment>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </PortfolioWidth>
    </section>
  );
}
