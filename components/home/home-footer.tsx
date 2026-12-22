import { PortfolioWidth } from "@/components/home/shared/portfolio-width";

export function HomeFooter(): React.JSX.Element {
  return (
    <footer
      data-surface="ink"
      className="border-t border-rule-soft bg-night pb-safe-bottom text-helix-key text-quiet"
    >
      <PortfolioWidth className="flex flex-wrap items-center justify-between gap-4 py-7">
        <span>© 2026 Vedant Narang</span>
        <a
          href="#top"
          className="portfolio-focus inline-flex min-h-hit items-center text-tone hover:text-action"
        >
          Back to top
        </a>
      </PortfolioWidth>
    </footer>
  );
}
