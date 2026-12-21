"use client";

import { useEffect, useRef } from "react";
import { MOTION_OK } from "@/lib/gsap";
import type { ContributionDay } from "./contribution-grid";
import { nextGeneration, seedLife } from "./life";

const COLORS = [
  "bg-raised-alt",
  "bg-contribution-low",
  "bg-contribution-mid",
  "bg-contribution-high",
  "bg-action",
];

export function ContributionBoard({ days }: { days: (ContributionDay | null)[] }): React.JSX.Element {
  const board = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const button = board.current;
    if (!button) return;
    const motion = matchMedia(MOTION_OK);
    const cells = Array.from(button.children);
    let timer: number | undefined;
    let pointer: { x: number; y: number } | null = null;

    function reset() {
      window.clearInterval(timer);
      timer = undefined;
      button?.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
      for (const cell of cells) cell.removeAttribute("data-alive");
      button?.setAttribute("aria-disabled", String(!motion.matches));
    }

    function play(seed: number) {
      if (!motion.matches || timer !== undefined || !days[seed]) return;
      button?.setAttribute("aria-disabled", "true");
      let state = seedLife(
        days.map((day) => day?.level ?? 0),
        seed,
      );
      let generation = 0;
      function paint(previous?: Uint8Array) {
        cells.forEach((cell, index) => {
          if (state[index] !== previous?.[index]) cell.setAttribute("data-alive", String(state[index]));
        });
      }
      paint();
      timer = window.setInterval(() => {
        const previous = state;
        state = nextGeneration(previous);
        paint(previous);
        if (++generation === 46) reset();
      }, 95);
    }

    function handlePointerDown(event: PointerEvent) {
      pointer = event.isPrimary && event.button === 0 ? { x: event.clientX, y: event.clientY } : null;
    }

    function handleClick(event: MouseEvent) {
      if (!event.detail) {
        play(Math.floor(days.length / 2));
        return;
      }
      const start = pointer;
      pointer = null;
      if (!start || Math.hypot(event.clientX - start.x, event.clientY - start.y) > 4) return;
      if (event.target instanceof Element) play(cells.indexOf(event.target));
    }

    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver((entries) => {
            if (!entries.some((entry) => entry.isIntersecting)) return;
            observer?.disconnect();
            if (!motion.matches || timer !== undefined) return;
            cells.forEach((cell, index) => {
              cell.animate([{ transform: "scale(0)" }, { transform: "scale(1)" }], {
                duration: 420,
                delay: 200 + Math.floor(index / 7) * 13,
                easing: "cubic-bezier(.2,.9,.3,1.25)",
                fill: "backwards",
              });
            });
          });
    observer?.observe(button);
    button.setAttribute("aria-disabled", String(!motion.matches));
    motion.addEventListener("change", reset);
    button.addEventListener("pointerdown", handlePointerDown);
    button.addEventListener("click", handleClick);
    return () => {
      observer?.disconnect();
      motion.removeEventListener("change", reset);
      button.removeEventListener("pointerdown", handlePointerDown);
      button.removeEventListener("click", handleClick);
      reset();
    };
  }, [days]);

  return (
    <button
      ref={board}
      type="button"
      aria-label="Play Conway’s Game of Life on the contribution calendar"
      aria-describedby="contribution-summary"
      className="portfolio-focus grid w-full auto-cols-fr grid-flow-col grid-rows-7 gap-0.75 cursor-pointer focus-visible:-outline-offset-2 aria-disabled:cursor-default [&>span]:aspect-square [&>span]:rounded-[1px] [&>[data-alive='0']]:bg-raised-alt [&>[data-alive='1']]:bg-chalk"
    >
      {days.map((day, index) => (
        <span
          key={index}
          aria-hidden="true"
          title={day?.title}
          className={day ? COLORS[day.level] : "invisible"}
        />
      ))}
    </button>
  );
}
