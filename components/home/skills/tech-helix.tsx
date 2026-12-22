"use client";

import { useEffect, useRef } from "react";
import { MOTION_OK } from "@/lib/gsap";
import { layoutHelix } from "./helix-layout";
import { HELIX_PAIRS } from "./skills-content";

const REVOLUTION_MS = 26_000;
const SCROLL_FACTOR = 0.0032;
const VISIBILITY_THRESHOLD = 0.05;

export function TechHelix(): React.JSX.Element {
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = frame.current;
    if (
      !element ||
      typeof ResizeObserver === "undefined" ||
      typeof IntersectionObserver === "undefined"
    )
      return;

    const motion = matchMedia(MOTION_OK);
    let draw: ReturnType<typeof layoutHelix> | undefined;
    let isVisible = false;
    let hasEntered = false;
    let fade: Animation | undefined;
    let request: number | undefined;
    let previous: number | undefined;
    let rotation = 0;

    function paint() {
      draw?.(rotation + window.scrollY * SCROLL_FACTOR);
    }

    function tick(now: number) {
      const elapsed = now - (previous ?? now);
      previous = now;
      rotation += (elapsed * 2 * Math.PI) / REVOLUTION_MS;
      paint();
      request = requestAnimationFrame(tick);
    }

    function stop() {
      if (request !== undefined) cancelAnimationFrame(request);
      request = undefined;
      previous = undefined;
    }

    const sync = () => {
      if (!motion.matches) {
        fade?.cancel();
        element.removeAttribute("data-animated");
        element.querySelectorAll("span, i").forEach((node) => node.removeAttribute("style"));
      }
      if (!draw || !isVisible || document.hidden || !motion.matches) {
        stop();
        return;
      }
      if (request !== undefined) return;
      element.setAttribute("data-animated", "");
      paint();
      if (!hasEntered) {
        hasEntered = true;
        fade = element.animate?.([{ opacity: 0 }, { opacity: 1 }], 1100);
      }
      request = requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      draw = width > 0 ? layoutHelix(element, width, height) : undefined;
      // A paused desktop pose can otherwise widen the page after a mobile resize.
      if (element.hasAttribute("data-animated")) paint();
      sync();
    });
    const visibility = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        isVisible = entry.isIntersecting && entry.intersectionRatio >= VISIBILITY_THRESHOLD;
        sync();
      },
      { threshold: VISIBILITY_THRESHOLD },
    );

    resize.observe(element);
    visibility.observe(element);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      stop();
      fade?.cancel();
      resize.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, []);

  return (
    <div
      ref={frame}
      aria-hidden="true"
      className="group/helix relative mx-auto grid h-helix-height w-full max-w-helix grid-rows-12 opening:h-helix-height-large"
    >
      {HELIX_PAIRS.map(([bright, other]) => (
        <div
          key={bright}
          className="flex items-center [&>span]:rounded-md [&>span]:bg-board [&>span]:px-2.25 [&>span]:py-px group-data-animated/helix:[&>*]:absolute group-data-animated/helix:[&>*]:top-0 group-data-animated/helix:[&>span]:left-1/2 group-data-animated/helix:[&>span]:-translate-x-1/2 group-data-animated/helix:[&>span]:whitespace-nowrap"
        >
          <span className="font-bold text-chalk">{bright}</span>
          <i className="h-px flex-1 bg-rule group-data-animated/helix:left-0 group-data-animated/helix:w-full" />
          <span className="font-medium text-tone">{other}</span>
        </div>
      ))}
    </div>
  );
}
