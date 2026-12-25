import Link from "next/link";
import { getReleases } from "@/lib/content";
import { PortfolioWidth } from "@/components/home/shared/portfolio-width";
import { HomeNavigation } from "./home-navigation";

export function HomeHeader(): React.JSX.Element {
  const resume = getReleases().find((release) => release.latest)?.pdfPath;

  return (
    <header
      data-surface="paper"
      className="fixed inset-x-0 top-0 z-50 border-b border-rule-soft bg-paper pt-safe-top text-chalk data-[surface=ink]:bg-night"
    >
      <div
        aria-hidden="true"
        data-progress
        className="pointer-events-none absolute inset-x-0 -bottom-px h-0.5 origin-left transform-[scaleX(0)] bg-action"
      />
      <PortfolioWidth className="flex h-header items-center justify-between gap-2 wide:gap-6">
        <Link
          href="/#top"
          className="portfolio-focus flex min-h-hit items-center gap-2.5 text-brand font-bold tracking-tight whitespace-nowrap"
        >
          <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
            <rect width="32" height="32" rx="7" className="fill-carbon" />
            <path d="m7 9 7 7-7 7" fill="none" className="stroke-mist" strokeWidth="3" />
            <path d="M16 23h9" className="stroke-signal" strokeWidth="3" />
          </svg>
          Vedant Narang
        </Link>
        <HomeNavigation resume={resume} />
      </PortfolioWidth>
    </header>
  );
}
