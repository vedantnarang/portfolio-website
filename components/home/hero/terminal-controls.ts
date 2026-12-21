import { MOTION_OK } from "@/lib/gsap";
import { bindRotation } from "@/components/home/shared/rotation";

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

  bindRotation(button, {
    signal,
    radiansPerWidth: 5,
    getAngle: () => angle,
    onDrag(value) {
      target = value;
      schedule();
    },
    onSpin() {
      target += motion.matches ? 2 * Math.PI : Math.PI;
      schedule();
    },
  });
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
    cancelAnimationFrame(frame);
  };
}
