"use client";

import { useEffect, useRef, useState } from "react";
import { createTerminalRenderer } from "./terminal-renderer";
import { bindTerminal } from "./terminal-controls";

export function TerminalModel(): React.JSX.Element {
  const button = useRef<HTMLButtonElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const control = button.current;
    const context = canvas.current?.getContext("2d");
    if (!control || !context) return;
    const cleanup = bindTerminal(control, createTerminalRenderer(context));
    const frame = requestAnimationFrame(() => setIsReady(true));
    return () => {
      cancelAnimationFrame(frame);
      cleanup();
    };
  }, []);

  return (
    <div className="relative col-start-1 row-start-3 w-terminal-mobile justify-self-center motion-safe:animate-terminal-boot opening:col-start-2 opening:row-span-2 opening:row-start-1 opening:w-full opening:max-w-terminal">
      <button
        ref={button}
        type="button"
        disabled={!isReady}
        aria-hidden={!isReady}
        aria-label="Rotate the terminal"
        className="portfolio-focus group block w-full cursor-grab touch-pan-y select-none active:cursor-grabbing disabled:invisible"
      >
        <canvas
          ref={canvas}
          width="1080"
          height="1080"
          aria-hidden="true"
          className="block aspect-square w-full"
        />
        <small className="flex items-center justify-center gap-2 text-hint text-tone group-hover:text-chalk">
          <svg
            width="20"
            height="16"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          >
            <path d="M1 8h18M6 3 1 8l5 5m8-10 5 5-5 5" />
          </svg>
          Drag or tap to spin
        </small>
      </button>
      {!isReady && (
        <svg
          role="img"
          aria-label="A lime green desktop terminal displaying a command prompt"
          viewBox="0 0 100 100"
          className="absolute inset-x-0 top-0 w-full fill-signal stroke-carbon"
        >
          <rect x="13" y="16" width="74" height="68" rx="6" />
          <rect x="18" y="21" width="64" height="48" rx="4" className="fill-carbon" />
          <path d="m36 33 12 12-12 12m17 0h13" strokeWidth="5" className="fill-none stroke-signal" />
          <path d="M21 76h9m32 0h16" strokeWidth="3" />
        </svg>
      )}
    </div>
  );
}
