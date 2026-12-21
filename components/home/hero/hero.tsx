import { PortfolioWidth } from "@/components/home/shared/portfolio-width";
import { action } from "@/components/home/shared/action";
import { cn } from "@/lib/utils";
import { FlickstatStrip } from "./flickstat-strip";
import { TerminalModel } from "./terminal-model";

const CTA = "flex-auto px-2 py-3 cta:flex-none cta:px-4";

export function Hero(): React.JSX.Element {
  return (
    <section id="top" className="overflow-x-clip">
      <PortfolioWidth>
        <div className="grid grid-cols-1 items-center gap-4 py-7.5 opening:min-h-hero opening:grid-cols-[minmax(0,1fr)_48%] opening:gap-x-opening-gap opening:gap-y-7 opening:py-opening">
          <h1 className="text-display-mobile opening:self-end opening:text-display">
            Vedant{" "}
            <span className="block">
              Narang
              <span aria-hidden="true" className="ml-period-gap inline-block size-period bg-action" />
            </span>
          </h1>
          <TerminalModel />
          <div className="contents opening:block opening:self-start">
            <p className="text-role">Backend-focused full-stack developer</p>
            <p className="max-w-intro text-intro text-tone opening:mt-3.5 opening:mb-6">
              I build web applications with Next.js and the MERN stack. Most of my work happens behind
              the interface, from REST APIs and data pipelines to authentication.
            </p>
            {/* Destination sections arrive in phases 07 and 12. */}
            <div className="flex flex-wrap items-center gap-1.5 opening:gap-2.5">
              <a href="#projects" className={cn(action(), CTA, "group")}>
                See projects
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  className="motion-safe:transition-transform motion-safe:duration-250 motion-safe:ease-portfolio motion-safe:group-hover:translate-y-0.75"
                >
                  <path d="M9 2v14m-6-6 6 6 6-6" />
                </svg>
              </a>
              <a
                href="#contact"
                className={cn(
                  action({ intent: "outline" }),
                  CTA,
                  "border-chalk hover:bg-chalk hover:text-board",
                )}
              >
                Send a message
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-caption text-tone opening:mt-5.5">
              <span className="flex items-center gap-1.75">
                <svg
                  aria-hidden="true"
                  width="15"
                  height="17"
                  viewBox="0 0 16 18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M14 7q0 4-6 10Q2 11 2 7a6 6 0 1 1 12 0Z" />
                  <circle cx="8" cy="7" r="2" />
                </svg>
                Gurugram, India
              </span>
              <span className="flex items-center gap-1.75">
                <span aria-hidden="true" className="size-2 rounded-full bg-action" />
                Open to remote
              </span>
            </div>
          </div>
        </div>
        <FlickstatStrip />
      </PortfolioWidth>
    </section>
  );
}
