"use client";

import { useEffect, useRef, useState } from "react";
import type { bindPortrait } from "./portrait-controls";

export function Portrait({ active }: { active: number }): React.JSX.Element {
  const button = useRef<HTMLButtonElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const controller = useRef<ReturnType<typeof bindPortrait>>(null);
  const current = useRef(active);
  const [status, setStatus] = useState<"loading" | "ready" | "unavailable">("loading");

  useEffect(() => {
    current.current = active;
    controller.current?.select(active);
  }, [active]);

  useEffect(() => {
    const control = button.current;
    const surface = canvas.current;
    if (!control || !surface) return;
    let disposed = false;

    async function load(target: HTMLButtonElement, element: HTMLCanvasElement) {
      try {
        const { bindPortrait } = await import("./portrait-controls");
        if (disposed) return;
        controller.current = bindPortrait(target, element);
        controller.current?.select(current.current);
        setStatus(controller.current ? "ready" : "unavailable");
      } catch (error) {
        if (disposed) return;
        console.error("Could not load the career portrait", error);
        setStatus("unavailable");
      }
    }

    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            (entries) => {
              if (!entries.some((entry) => entry.isIntersecting)) return;
              observer?.disconnect();
              void load(control, surface);
            },
            { rootMargin: "400px 0px" },
          );
    if (observer) observer.observe(control);
    else void load(control, surface);

    return () => {
      disposed = true;
      observer?.disconnect();
      controller.current?.dispose();
      controller.current = null;
    };
  }, []);

  return (
    <div className="relative mx-auto w-portrait stage:w-portrait-large">
      <button
        ref={button}
        type="button"
        aria-label="Rotate the 3D character"
        disabled={status !== "ready"}
        className="portfolio-focus grid w-full cursor-grab touch-pan-y place-items-center select-none active:cursor-grabbing disabled:invisible"
      >
        <canvas
          ref={canvas}
          width="640"
          height="640"
          aria-hidden="true"
          className="block h-auto w-full"
        />
        <span className="text-hint text-tone short-stage:hidden">Drag or tap to spin</span>
      </button>
      {status === "unavailable" && (
        <p role="status" className="absolute inset-0 grid place-items-center text-center text-caption text-tone">
          Portrait unavailable. Refresh to retry.
        </p>
      )}
    </div>
  );
}
