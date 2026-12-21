import { MOTION_OK } from "@/lib/gsap";

type Drag = { id: number; x: number; angle: number; width: number };

export function bindTerminal(
  button: HTMLButtonElement,
  draw: (angle: number, scroll: number) => void,
): () => void {
  // This controller lives for one button mount. No animation ticks enter React state.
  const motion = matchMedia(MOTION_OK);
  const events = new AbortController();
  const { signal } = events;
  let angle = 0.61;
  let target = angle;
  let last = 0;
  let frame = 0;
  let fraction = -1;
  let distance = 1;
  let start: Drag | null = null;
  let dragged = false;

  function paint(time: number) {
    frame = 0;
    const delta = target - angle;
    const next = motion.matches ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
    if (delta === 0 && fraction === next) return;
    fraction = next;
    angle =
      !motion.matches || Math.abs(delta) < 0.002
        ? target
        : angle + delta * (1 - Math.exp(-Math.min(time - last, 32) / 110));
    last = time;
    draw(angle, fraction);
    if (angle !== target) schedule();
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(paint);
  }

  function measure() {
    // The wrapper is positioned, so include its offset from the document.
    let top = 0;
    for (let node: Element | null = button; node instanceof HTMLElement; node = node.offsetParent) {
      top += node.offsetTop;
    }
    distance = Math.max(1, top + button.offsetHeight * 0.6);
    schedule();
  }

  function release() {
    if (start && button.hasPointerCapture(start.id)) button.releasePointerCapture(start.id);
    start = null;
  }

  button.addEventListener(
    "pointerdown",
    (event) => {
      if (!event.isPrimary || event.button !== 0 || start) return;
      button.setPointerCapture(event.pointerId);
      start = { id: event.pointerId, x: event.clientX, angle, width: button.clientWidth };
      dragged = false;
    },
    { signal },
  );

  button.addEventListener(
    "pointermove",
    (event) => {
      if (!start || start.id !== event.pointerId) return;
      const dx = event.clientX - start.x;
      if (Math.abs(dx) > 4) dragged = true;
      if (dragged) {
        target = start.angle + (dx * 5) / start.width;
        schedule();
      }
    },
    { signal },
  );

  function handleEnd(event: PointerEvent) {
    if (event.pointerId === start?.id) release();
  }
  button.addEventListener("pointercancel", handleEnd, { signal });
  button.addEventListener("lostpointercapture", handleEnd, { signal });
  button.addEventListener(
    "click",
    (event) => {
      if (dragged && event.detail !== 0) return;
      target += motion.matches ? 2 * Math.PI : Math.PI;
      schedule();
    },
    { signal },
  );
  window.addEventListener("scroll", schedule, { passive: true, signal });
  window.addEventListener("resize", measure, { signal });
  motion.addEventListener("change", schedule, { signal });
  const observer = new ResizeObserver(measure);
  observer.observe(button);
  if (button.parentElement?.parentElement) observer.observe(button.parentElement.parentElement);
  measure();

  return () => {
    events.abort();
    observer.disconnect();
    release();
    cancelAnimationFrame(frame);
  };
}
