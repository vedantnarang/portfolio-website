"use client";

import { useEffect, useRef } from "react";
import { MOTION_OK } from "@/lib/gsap";

/**
 * Hangs a draggable lemon-and-chilli charm behind its children.
 * Place an empty `data-nimbu-slot` element among them to set where it hangs and how wide it is.
 */
export function NimbuMirchi({ children }: { children: React.ReactNode }): React.JSX.Element {
  const container = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const frame = container.current;
    const surface = canvas.current;
    const slot = frame?.querySelector<HTMLElement>("[data-nimbu-slot]");
    if (!frame || !surface || !slot) return;

    const motion = matchMedia(MOTION_OK);
    let isCancelled = false;
    let dispose: (() => void) | undefined;

    async function hang(target: HTMLElement, paint: HTMLCanvasElement, mark: HTMLElement) {
      try {
        const { createNimbuMirchi } = await import("./nimbu-mirchi-engine");
        if (isCancelled) return;
        dispose = createNimbuMirchi({
          container: target,
          canvas: paint,
          slot: mark,
          hasBreeze: () => motion.matches,
        });
      } catch (error) {
        // The charm is decorative, so the footer carries on without it when WebGL is unavailable.
        console.warn("The nimbu mirchi charm could not load.", error);
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        void hang(frame, surface, slot);
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(frame);

    return () => {
      isCancelled = true;
      observer.disconnect();
      dispose?.();
    };
  }, []);

  return (
    <div ref={container} className="relative touch-pan-y overflow-hidden">
      <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />
      <div className="relative">{children}</div>
    </div>
  );
}
