import { PortfolioWidth } from "@/components/home/shared/portfolio-width";
import { CERTIFICATES } from "./certificates";
import { Certifications } from "./certifications";

export function CredentialsBand({
  children,
}: {
  children?: React.ReactNode;
}): React.JSX.Element | null {
  const isPreview = process.env.NODE_ENV === "development";
  const certificates = CERTIFICATES.filter((item) => item.status === "verified" || isPreview);
  const showCertificates = isPreview || certificates.length > 0;
  if (!showCertificates && !children) return null;

  return (
    <section
      id="credentials"
      aria-label="Credentials"
      data-surface="sand"
      className="py-section text-chalk last:min-h-last-section"
    >
      <PortfolioWidth className="grid grid-cols-1 items-start">
        {showCertificates && <Certifications certificates={certificates} />}
        {children}
      </PortfolioWidth>
    </section>
  );
}
