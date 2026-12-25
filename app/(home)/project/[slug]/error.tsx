"use client";

import { action } from "@/components/home/shared/action";
import { PortfolioWidth } from "@/components/home/shared/portfolio-width";

export default function ProjectError({ reset }: { reset: () => void }): React.JSX.Element {
  return (
    <main id="home" className="pt-header-offset">
      <PortfolioWidth className="py-24">
        <h1 className="mb-6 text-3xl font-semibold">This case study couldn’t load.</h1>
        <button type="button" className={action()} onClick={reset}>Try again</button>
      </PortfolioWidth>
    </main>
  );
}
