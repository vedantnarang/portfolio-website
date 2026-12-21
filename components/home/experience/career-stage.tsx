"use client";

import { useEffect, useRef, useState } from "react";
import { bindHistory } from "./history-controls";
import { Portrait } from "./portrait";

const ARROW =
  "portfolio-focus grid size-hit shrink-0 cursor-pointer place-items-center rounded-full border border-chalk hover:bg-signal aria-disabled:cursor-default aria-disabled:bg-transparent aria-disabled:opacity-35";

export function CareerStage({
  labels,
  children,
}: {
  labels: string[];
  children: React.ReactNode;
}): React.JSX.Element {
  const stage = useRef<HTMLDivElement>(null);
  const history = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLSpanElement>(null);
  const controls = useRef<ReturnType<typeof bindHistory> | null>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!stage.current || !history.current || !rail.current) return;
    const controller = bindHistory(stage.current, history.current, rail.current, setActive);
    controls.current = controller;
    return () => {
      controls.current = null;
      controller.dispose();
    };
  }, []);

  return (
    <div className="relative stage:grid stage:grid-cols-[44%_minmax(0,1fr)] stage:items-start stage:gap-career-gap">
      <div
        ref={stage}
        className="sticky top-header-offset z-10 bg-paper pt-2 pb-3 short-stage:flex short-stage:items-center stage:top-stage-top stage:bg-transparent"
      >
        <Portrait active={active} />
        <div className="mx-auto mt-2 flex max-w-chapters items-center justify-between font-semibold short-stage:mt-0 short-stage:flex-1 short-stage:gap-1.25 short-stage:text-sm stage:mt-4.5">
          <button
            type="button"
            aria-label="Previous chapter"
            aria-disabled={active === 0}
            className={ARROW}
            onClick={() => controls.current?.go(-1)}
          >
            <svg
              width="24"
              height="24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              <path d="M21 12H3m8-8-8 8 8 8" />
            </svg>
          </button>
          <span aria-live="polite" aria-atomic="true" className="text-center">
            {labels[active]}
          </span>
          <button
            type="button"
            aria-label="Next chapter"
            aria-disabled={active === labels.length - 1}
            className={ARROW}
            onClick={() => controls.current?.go(1)}
          >
            <svg
              width="24"
              height="24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              <path d="M3 12h18m-8-8 8 8-8 8" />
            </svg>
          </button>
        </div>
      </div>
      <div className="relative" ref={history}>
        <span aria-hidden="true" className="absolute inset-y-0 left-1.75 w-0.5 bg-chalk/18">
          <span ref={rail} className="block size-full origin-top bg-action transform-[scaleY(0)]" />
        </span>
        {children}
      </div>
    </div>
  );
}
