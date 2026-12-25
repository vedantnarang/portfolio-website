import { PortfolioWidth } from "@/components/home/shared/portfolio-width";

export default function Loading(): React.JSX.Element {
  return (
    <main id="home" aria-busy="true" className="pt-header-offset">
      <PortfolioWidth className="pt-[clamp(32px,6vh,64px)] motion-safe:animate-pulse">
        <span className="sr-only">Loading case study</span>
        <div className="mb-[clamp(28px,5vw,56px)] h-6 w-28 rounded bg-rule" />
        <div className="mb-[clamp(28px,5vw,56px)] h-[clamp(2.2rem,6.6vw,5.4rem)] w-2/3 rounded bg-rule" />
        <div className="mb-[clamp(28px,4vw,48px)] h-48 border-y border-rule bg-raised-alt wide:h-24" />
        <div className="aspect-video rounded-xl bg-rule" />
      </PortfolioWidth>
    </main>
  );
}
