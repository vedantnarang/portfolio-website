import type { Metadata } from "next";
import { PortfolioWidth } from "@/components/home/shared/portfolio-width";

export const metadata: Metadata = {
  title: { absolute: "Vedant Narang, backend-focused full-stack developer" },
  description:
    "Portfolio of Vedant Narang, a backend-focused full-stack developer based in Gurugram, India.",
};

export default function HomePage(): React.JSX.Element {
  return (
    <main
      id="home"
      tabIndex={-1}
      className="portfolio-focus scroll-mt-header-offset pt-header-offset [&_[id]]:scroll-mt-header-offset"
    >
      <section id="top">
        <PortfolioWidth className="py-section">
          <h1 className="text-display-mobile opening:text-display">Vedant Narang</h1>
        </PortfolioWidth>
      </section>
    </main>
  );
}
