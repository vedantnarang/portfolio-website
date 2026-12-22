import { PortfolioWidth } from "@/components/home/shared/portfolio-width";
import { BackToTop } from "./footer/back-to-top";
import { SocialSignature } from "./footer/social-signature";

export function HomeFooter(): React.JSX.Element {
  return (
    <footer
      data-surface="ink"
      className="border-t border-rule bg-night pb-safe-bottom text-chalk"
    >
      <PortfolioWidth className="pt-10 pb-14 sm:pt-heading">
        <div className="relative flex items-center justify-between">
          <div className="min-w-0">
            <SocialSignature />
            <p className="mt-3 text-caption text-quiet">© 2026 Vedant Narang</p>
          </div>
          <BackToTop />
        </div>
      </PortfolioWidth>
    </footer>
  );
}
