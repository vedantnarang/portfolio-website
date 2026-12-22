"use client";

import { useEffect, useRef, useState } from "react";
import type { Video } from "@/data/videos";
import { CameraDisplay } from "./camera-display";
import { drawCamera } from "./draw-camera";

function CameraShell() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const element = canvas.current;
    const body = element?.parentElement;
    if (!element || !body) return;
    if (typeof IntersectionObserver === "undefined" || body.matches(":focus-within")) {
      drawCamera(element);
      return;
    }
    const paint = () => {
      observer.disconnect();
      body.removeEventListener("focusin", paint);
      drawCamera(element);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) paint();
      },
      { rootMargin: "600px" },
    );
    observer.observe(element);
    body.addEventListener("focusin", paint);
    return () => {
      observer.disconnect();
      body.removeEventListener("focusin", paint);
    };
  }, []);
  return (
    <canvas
      ref={canvas}
      width={896}
      height={576}
      aria-hidden="true"
      className="block h-auto w-full drop-shadow-camera"
    />
  );
}

interface CameraProps {
  videos: readonly Video[];
  pending?: boolean;
}

export function Camera({ videos, pending = false }: CameraProps): React.JSX.Element {
  const [index, setIndex] = useState(0);
  const video = videos[index];
  return (
    <figure
      aria-busy={pending}
      className="w-full max-w-camera min-w-0 justify-self-center text-center"
    >
      <div className="@container relative -rotate-4 motion-safe:transition-transform motion-safe:duration-450 motion-safe:ease-portfolio motion-safe:focus-within:-translate-y-1 motion-safe:focus-within:-rotate-1 motion-safe:hover:-translate-y-1 motion-safe:hover:-rotate-1">
        <CameraShell />
        <CameraDisplay id={video?.[0]} position={video ? index + 1 : 0} count={videos.length} />
        <button
          type="button"
          disabled={pending || videos.length < 2}
          aria-label="Show next YouTube video"
          onClick={() => setIndex((current) => (current + 1) % videos.length)}
          className="portfolio-focus absolute inset-[3%_2%_4%] enabled:cursor-pointer"
        />
        {video && (
          <a
            className="portfolio-focus absolute top-[59%] left-[84%] z-10 aspect-square w-[17%] min-w-hit -translate-1/2 rounded-full ring-signal hover:ring-3 focus-visible:ring-3"
            href={`https://www.youtube.com/watch?v=${video[0]}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Watch ${video[1]} on YouTube (new tab)`}
          />
        )}
      </div>
      <figcaption className="mt-6 mb-1 text-balance leading-[1.35] font-semibold wrap-anywhere">
        <div className="grid min-h-[2lh]">
          {/* Reserve the tallest title at the current width without measuring the DOM. */}
          {videos.map(([id, title]) => (
            <span key={id} aria-hidden="true" className="invisible col-start-1 row-start-1">
              {title}
            </span>
          ))}
          <div aria-live="polite" aria-atomic="true" className="col-start-1 row-start-1">
            {video?.[1] ?? "Videos unavailable"}
          </div>
        </div>
        {videos.length > 1 && (
          <span className="mt-2 block text-helix-key font-normal text-tone">
            Tap the camera to browse. Press play to watch on YouTube.
          </span>
        )}
      </figcaption>
    </figure>
  );
}
