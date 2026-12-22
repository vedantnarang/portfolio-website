import { PortfolioWidth } from "@/components/home/shared/portfolio-width";
import { cn } from "@/lib/utils";
import { CERTIFICATES } from "./certificates";
import { Certifications } from "./certifications";
import { Education } from "./education";

export function CredentialsBand(): React.JSX.Element {
  const isPreview = process.env.NODE_ENV === "development";
  const certificates = CERTIFICATES.filter((item) => item.status === "verified" || isPreview);
  const hasCertificates = isPreview || certificates.length > 0;

  return (
    <section
      id="credentials"
      aria-label="Credentials"
      data-surface="sand"
      className="py-section text-chalk last:min-h-last-section"
    >
      <PortfolioWidth
        className={cn(
          "grid grid-cols-1 items-start gap-credentials-gap",
          hasCertificates && "wide:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]",
        )}
      >
        {hasCertificates && <Certifications certificates={certificates} />}
        <Education />
      </PortfolioWidth>
    </section>
  );
}
