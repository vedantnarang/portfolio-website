import { Suspense } from "react";
import { action } from "@/components/home/shared/action";
import { PortfolioWidth } from "@/components/home/shared/portfolio-width";
import { SectionHeading } from "@/components/home/shared/section-heading";
import { SAVED_VIDEOS } from "@/data/videos";
import { Camera } from "./camera";
import { getUploads } from "./uploads";

async function Uploads(): Promise<React.JSX.Element> {
  return <Camera videos={await getUploads()} />;
}

export function YouTube(): React.JSX.Element {
  return (
    <section
      id="youtube"
      aria-labelledby="channel-title"
      data-surface="mist"
      className="py-section text-chalk last:min-h-last-section"
    >
      <PortfolioWidth className="grid grid-cols-1 items-center gap-channel-gap stage:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div>
          <SectionHeading id="channel-title" lead="Life" muted="off the clock" className="mb-6" />
          <p className="mb-7 max-w-channel text-channel">
            When I close my laptop, I like to pick up a camera. My lifestyle videos on YouTube are a
            little window into my day.
          </p>
          <a
            className={action()}
            href="https://www.youtube.com/@vedantnarang"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg width="22" height="16" viewBox="0 0 22 16" fill="currentColor" aria-hidden="true">
              <path
                fillRule="evenodd"
                d="M4 .7Q11 0 18 .7Q21 .9 21.4 4Q22 8 21.4 12Q21 15 18 15.3Q11 16 4 15.3Q1 15 .6 12Q0 8 .6 4Q1 1 4 .7M9 4.6v6.8L15 8Z"
              />
            </svg>
            Visit my channel
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <path d="M3 13 13 3M4 3h9v9" />
            </svg>
          </a>
        </div>
        <Suspense fallback={<Camera videos={SAVED_VIDEOS} pending />}>
          <Uploads />
        </Suspense>
      </PortfolioWidth>
    </section>
  );
}
