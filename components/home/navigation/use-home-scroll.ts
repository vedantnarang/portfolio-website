import { useEffect, useState, type RefObject } from "react";
import { usePathname } from "next/navigation";
import { MOTION_OK } from "@/lib/gsap";
import { observeReveals } from "@/components/home/shared/observe-reveals";

const PAPER = new Map([
  ["top", "mist"], ["about", "field"], ["experience", "peach"],
  ["projects", "peach"], ["skills", "sky"], ["credentials", "mist"],
  ["youtube", "mist"], ["contact", "mist"], ["footer", "mist"],
]);
const INK = new Set(["projects", "contact", "footer"]);

function clamp(value: number) {
  return Math.min(1, Math.max(0, value));
}

function blend(from: string, to: string, t: number) {
  if (from === to || t >= 1) return `var(--color-${to})`;
  const percent = (100 * t * t * (3 - 2 * t)).toFixed(1);
  return `color-mix(in oklab, var(--color-${to}) ${percent}%, var(--color-${from}))`;
}

export function useHomeScroll(panel: RefObject<HTMLElement | null>): string {
  const pathname = usePathname();
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const header = panel.current?.closest("header");
    const root = header?.closest<HTMLElement>("[data-portfolio]");
    const progress = header?.querySelector<HTMLElement>("[data-progress]");
    if (!root || !header || !progress) return;

    const sections = Array.from(root.querySelectorAll("#home > section, footer"));
    const motion = window.matchMedia(MOTION_OK);
    const stopReveals = observeReveals(root, motion);
    let frame = 0;

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const update = () => {
      frame = 0;
      const height = window.innerHeight;
      const max = document.documentElement.scrollHeight - height;
      const fraction = max > 0 ? clamp(window.scrollY / max) : 0;
      const edge = header.offsetHeight + 1;
      const bounds = sections.map((section) => {
        const id = section.matches("footer") ? "footer" : section.id;
        const { top, bottom } = section.getBoundingClientRect();
        return { id, top, bottom, paper: PAPER.get(id) ?? "mist" };
      });
      const at = (y: number) => bounds.find(({ top, bottom }) => top <= y && bottom > y);
      const active = at(height * 0.475);
      const surface = INK.has(at(edge)?.id ?? "") ? "ink" : "paper";
      let paper = "var(--color-mist)";
      let night = 0;
      for (const [index, section] of bounds.entries()) {
        const previous = bounds[index - 1];
        if (!previous) continue;
        const span = Math.min(height, previous.bottom - previous.top);
        if (span <= 0) continue;
        const t = motion.matches ? clamp(1 - section.top / span) : Number(section.top <= edge);
        if (t > 0) paper = blend(previous.paper, section.paper, t);
        if (INK.has(section.id)) {
          night = Math.max(night, Math.min(t, clamp(section.bottom / height)));
        }
      }

      progress.style.transform = `scaleX(${fraction})`;
      if (header.dataset.surface !== surface) header.dataset.surface = surface;
      root.style.setProperty("--pf-paper", paper);
      root.style.setProperty("--pf-night", blend("pitch", "carbon", motion.matches ? night : 1));
      setCurrent(active?.id ?? "");
    };

    const events = ["scroll", "resize", "hashchange", "popstate", "pageshow"];
    events.forEach((name) => window.addEventListener(name, schedule, { passive: true }));
    motion.addEventListener("change", schedule);
    const resize = new ResizeObserver(schedule);
    resize.observe(root);
    sections.forEach((section) => resize.observe(section));
    // Wake up on layout shifts near the reading line, even without scrolling.
    const spy = typeof IntersectionObserver === "undefined" ? null :
      new IntersectionObserver(schedule, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((section) => spy?.observe(section));
    schedule();
    return () => {
      events.forEach((name) => window.removeEventListener(name, schedule));
      motion.removeEventListener("change", schedule);
      cancelAnimationFrame(frame);
      resize.disconnect();
      spy?.disconnect();
      stopReveals();
    };
  }, [panel, pathname]);

  return current;
}
