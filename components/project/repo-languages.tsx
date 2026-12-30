"use client";

import { useEffect, useRef, useState } from "react";
import type { LanguageShare } from "@/data/languages";
import { cn } from "@/lib/utils";
import { defragOnEntry } from "./defrag";

const PAINT = new Map([
  ["TypeScript", "bg-lang-ts"],
  ["JavaScript", "bg-lang-js"],
  ["Python", "bg-lang-py-light"],
  ["PLpgSQL", "bg-lang-sql"],
  ["HTML", "bg-lang-html"],
  ["CSS", "bg-lang-css"],
  ["EJS", "bg-lang-ejs"],
]);

function paint(name: string) {
  return PAINT.get(name) ?? "bg-lang-other";
}

function formatPercent(percent: number) {
  return percent < 0.1 ? "<0.1%" : `${percent.toFixed(1)}%`;
}

export function RepoLanguages({ languages }: { languages: LanguageShare[] }): React.JSX.Element {
  const strip = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (strip.current && canvas.current) return defragOnEntry(strip.current, canvas.current);
  }, []);

  const highlight = (name: string) => ({
    onPointerEnter: () => setActive(name),
    onPointerLeave: () => setActive(null),
  });
  const isDimmed = (name: string) => active !== null && active !== name;

  return (
    <div>
      {/* The list below carries the same data as text. */}
      <div aria-hidden="true" className="rounded-lg bg-carbon p-1">
        <div ref={strip} className="relative flex h-7 gap-0.5 overflow-hidden rounded-sm bg-carbon">
          {languages.map(({ name, percent }) => (
            <span
              key={name}
              data-segment
              {...highlight(name)}
              className={cn(
                "min-w-0.5 basis-0 motion-safe:transition-opacity motion-safe:duration-200",
                paint(name),
                isDimmed(name) && "opacity-25",
              )}
              style={{ flexGrow: percent }}
            />
          ))}
          <canvas ref={canvas} className="pointer-events-none absolute inset-0 size-full text-mist" />
        </div>
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-5">
        {languages.map(({ name, percent }) => (
          <li
            key={name}
            {...highlight(name)}
            className={cn(
              "flex items-center gap-2 py-1.5 motion-safe:transition-opacity motion-safe:duration-200",
              isDimmed(name) && "opacity-50",
            )}
          >
            <span aria-hidden="true" className={cn("size-3 rounded-xs ring-1 ring-carbon ring-inset", paint(name))} />
            <b className="font-semibold">{name}</b>
            <span className="text-tone tabular-nums">{formatPercent(percent)}</span>
          </li>
        ))}
      </ul>
      {/* <p className="mt-2 text-caption text-tone">Share of the repository’s code by size, as measured by GitHub.</p> */}
    </div>
  );
}
