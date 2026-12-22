import { PortfolioWidth } from "@/components/home/shared/portfolio-width";
import { BackToTop } from "./footer/back-to-top";
import { NimbuMirchi } from "./footer/nimbu-mirchi";
import { SocialSignature } from "./footer/social-signature";

export function HomeFooter(): React.JSX.Element {
  return (
    <footer
      data-surface="ink"
      className="border-t border-rule bg-night pb-safe-bottom text-chalk"
    >
      <NimbuMirchi>
        {/* Below `lg` the signature needs the full width, so the charm hangs in the space above it. */}
        <PortfolioWidth className="pt-38 pb-14 cta:pt-44 opening:pt-50 lg:pt-heading">
          <div className="relative flex items-center justify-between lg:gap-6 xl:gap-10">
            <div className="min-w-0 flex-1">
              <SocialSignature />
              <p className="mt-3 text-caption text-quiet">© 2026 Vedant Narang</p>
            </div>
            <BackToTop />
            <div
              data-nimbu-slot
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 w-20 shrink-0 cta:w-24 opening:w-28 lg:static xl:w-36"
            />
          </div>
        </PortfolioWidth>
      </NimbuMirchi>
    </footer>
  );
}
