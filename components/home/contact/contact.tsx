import { PortfolioWidth } from "@/components/home/shared/portfolio-width";
import { SectionHeading } from "@/components/home/shared/section-heading";
import { DeferredEditor } from "./deferred-editor";
import { ReachLinks } from "./reach-links";

export function Contact(): React.JSX.Element {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      data-surface="ink"
      className="bg-night py-section text-chalk last:min-h-last-section"
    >
      <PortfolioWidth>
        <SectionHeading id="contact-title" lead="Get" muted="in touch" />
        <DeferredEditor>
          <ReachLinks />
        </DeferredEditor>
      </PortfolioWidth>
    </section>
  );
}
