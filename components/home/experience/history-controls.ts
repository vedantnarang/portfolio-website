import { MOTION_OK } from "@/lib/gsap";

interface HistoryControls {
  go: (direction: -1 | 1) => void;
  dispose: () => void;
}

export function bindHistory(
  stage: HTMLElement,
  history: HTMLElement,
  rail: HTMLElement,
  onSelect: (index: number) => void,
): HistoryControls {
  const steps = Array.from(history.querySelectorAll("li"));
  const motion = matchMedia(MOTION_OK);
  let active = -1;
  let frame = 0;

  function readingPosition() {
    // The grid places the portrait beside the articles. Only the stacked stage obscures them.
    const stacked = stage.parentElement && getComputedStyle(stage.parentElement).display !== "grid";
    if (!stacked) return { line: window.innerHeight * 0.51, inset: 80 };
    const bottom = parseFloat(getComputedStyle(stage).top) + stage.offsetHeight;
    return { line: bottom + Math.max(60, (window.innerHeight - bottom) * 0.38), inset: bottom + 16 };
  }

  function update() {
    frame = 0;
    const rect = history.getBoundingClientRect();
    if (!rect.height) return;
    if (rect.top > window.innerHeight && active === 0) return;
    if (rect.bottom < 0 && active === steps.length - 1 && rail.style.transform === "scaleY(1)") return;
    const { line } = readingPosition();
    let next = 0;
    for (let i = 1; i < steps.length; i++) {
      if (steps[i].getBoundingClientRect().top <= line) next = i;
    }
    const progress = Math.max(0, Math.min(1, (line - rect.top) / rect.height));
    rail.style.transform = `scaleY(${progress})`;
    if (next === active) return;
    active = next;
    steps.forEach((step, index) => {
      if (index === active) step.setAttribute("aria-current", "step");
      else step.removeAttribute("aria-current");
    });
    onSelect(active);
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  function go(direction: -1 | 1) {
    const article = steps[active + direction]?.querySelector("article");
    if (!article) return;
    const { line, inset } = readingPosition();
    const rect = article.getBoundingClientRect();
    const landing = Math.max(inset, line - rect.height / 2);
    window.scrollBy({ top: rect.top - landing, behavior: motion.matches ? "smooth" : "instant" });
  }

  const resize = new ResizeObserver(schedule);
  resize.observe(stage);
  resize.observe(history);
  resize.observe(document.body);
  const events = new AbortController();
  for (const type of ["scroll", "resize", "pageshow", "hashchange"]) {
    window.addEventListener(type, schedule, { passive: true, signal: events.signal });
  }
  schedule();
  return {
    go,
    dispose() {
      cancelAnimationFrame(frame);
      events.abort();
      resize.disconnect();
    },
  };
}
