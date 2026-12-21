import { MOTION_OK } from "@/lib/gsap";
import { bindRotation } from "@/components/home/shared/rotation";
import { portraitRenderer } from "./portrait-renderer";

const POSES = [-0.45, 0.36, -0.24];
const TURN = 2 * Math.PI;

interface PortraitControls {
  select: (index: number) => void;
  dispose: () => void;
}

export function bindPortrait(
  button: HTMLButtonElement,
  canvas: HTMLCanvasElement,
): PortraitControls | null {
  const draw = portraitRenderer(canvas);
  if (!draw) return null;
  const motion = matchMedia(MOTION_OK);
  const events = new AbortController();
  let chapter = -1;
  let outfit = 0;
  let angle = POSES[0];
  let target = angle;
  let frame = 0;
  let last = 0;

  const paint = (now: number) => {
    frame = 0;
    const delta = target - angle;
    angle =
      !motion.matches || Math.abs(delta) < 0.003
        ? target
        : angle + delta * (1 - Math.exp(-Math.min(32, now - last) / 120));
    last = now;
    if (Math.abs(target - angle) < Math.PI) outfit = chapter;
    draw(outfit, angle);
    if (angle !== target) schedule();
  };

  function schedule() {
    if (!frame) frame = requestAnimationFrame(paint);
  }

  function select(next: number) {
    if (next === chapter) return;
    const pose = POSES[next];
    if (chapter < 0 || !motion.matches) {
      angle = target = pose;
      outfit = next;
    } else {
      // Keep the same visible angle, then take a full turn in the direction of travel.
      angle %= TURN;
      target = pose + Math.round((angle - pose) / TURN) * TURN;
      angle += next > chapter ? -TURN : TURN;
    }
    chapter = next;
    schedule();
  }

  bindRotation(button, {
    signal: events.signal,
    radiansPerWidth: -6,
    getAngle: () => angle,
    onDrag(value) {
      target = value;
      outfit = chapter;
      schedule();
    },
    onSpin() {
      target += motion.matches ? TURN : Math.PI / 2;
      schedule();
    },
  });
  motion.addEventListener("change", schedule, { signal: events.signal });
  return {
    select,
    dispose() {
      events.abort();
      cancelAnimationFrame(frame);
    },
  };
}
