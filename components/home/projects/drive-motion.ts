import { MOTION_OK } from "@/lib/gsap";
import type { ProjectSlug } from "@/data/projects";
import { bindDriveSound } from "./drive-sound";

function insertDisk(
  source: HTMLElement,
  slot: HTMLElement,
  computer: HTMLElement,
  onLock: () => void,
) {
  const a = source.getBoundingClientRect(),
    b = slot.getBoundingClientRect();
  if (
    !source.animate ||
    !a.width ||
    !b.width ||
    [a, b].some((rect) => rect.top >= innerHeight || rect.bottom <= 0)
  )
    return;
  const copy = source.cloneNode(true);
  if (!(copy instanceof HTMLElement)) return;
  const mask = document.createElement("div");
  copy.removeAttribute("data-floppy");
  mask.classList.add(
    "pointer-events-none",
    "absolute",
    "left-[5%]",
    "top-1/2",
    "z-10",
    "w-9/10",
    "origin-top",
    "overflow-hidden",
    "text-carbon",
  );
  mask.append(copy);
  slot.append(mask);
  const dx = a.left + a.width / 2 - b.left - b.width / 2,
    dy = a.top - b.top - b.height / 2;
  const scale = source.offsetWidth / copy.offsetWidth;
  const rotation = new DOMMatrix(getComputedStyle(source).transform);
  const roll = (Math.atan2(rotation.b, rotation.a) * 180) / Math.PI;
  const lift = Math.min(68, Math.hypot(dx, dy) * 0.15);
  const frames = Array.from({ length: 33 }, (_, i) => {
    const u = i / 32;
    const travel = u * u * (3 - 2 * u),
      remaining = 1 - travel;
    const x = dx * remaining,
      y = dy * remaining - 4 * lift * travel * remaining;
    const tilt = 76 * travel,
      size = scale + (1 - scale) * travel;
    return {
      transform: `translate(${x}px,${y}px) perspective(1600px) rotateX(${tilt}deg) rotateZ(${roll * remaining}deg) scale(${size})`,
    };
  });
  // Keep the mask anchored at the slot while the disk slides under its lip.
  const flight = mask.animate(frames, { duration: 480, fill: "forwards" });
  const feed = copy.animate(
    [
      { transform: "translateY(0)", easing: "ease-out" },
      { transform: "translateY(-75%)", offset: 0.55 },
      { transform: "translateY(-75%)", offset: 0.8, easing: "ease-in" },
      { transform: "translateY(-101%)" },
    ],
    { delay: 480, duration: 400, fill: "forwards" },
  );
  const led = computer.querySelector("[data-drive-led]")?.animate(
    [{ opacity: 1 }, { opacity: 0.15 }, { opacity: 1 }],
    { delay: 700, duration: 140, iterations: 2 },
  );
  let jolt: Animation | undefined;
  feed.onfinish = () => {
    mask.remove();
    jolt = computer.animate(
      [{ translate: "0 0" }, { translate: "0 2px", offset: 0.24 }, { translate: "0 0" }],
      { duration: 150, easing: "ease-out" },
    );
    onLock();
  };
  return () => {
    feed.onfinish = null;
    flight.cancel();
    feed.cancel();
    led?.cancel();
    jolt?.cancel();
    mask.remove();
  };
}
export function bindDrive(root: HTMLElement): {
  insert: (slug: ProjectSlug) => void;
  dispose: () => void;
} {
  const computer = root.querySelector<HTMLElement>("[data-computer]");
  const slot = root.querySelector<HTMLElement>("[data-slot]");
  const disks = Array.from(root.querySelectorAll<HTMLElement>("[data-disk]"));
  const motion = matchMedia(MOTION_OK);
  const events = new AbortController();
  const sound = bindDriveSound(root, events.signal);
  const options = { signal: events.signal, passive: true };
  let cancel: (() => void) | undefined;
  let frame = 0;
  let last = -1;

  function update() {
    frame = 0;
    if (!computer) return;
    const rect = root.getBoundingClientRect();
    const reveal = Math.min(
      1,
      Math.max(0, (innerHeight - rect.top) / Math.min(420, innerHeight * 0.65)),
    );
    const rest = motion.matches ? (1 - reveal) ** 3 : 0;
    if (rest === last) return;
    last = rest;
    computer.style.transform = rest
      ? `perspective(1100px) rotateX(${rest * 19}deg) translateY(${rest * 50}px)`
      : "";
    disks.forEach((disk, i) => {
      disk.style.transform = rest
        ? `translateY(${rest * (i + 1) * 35}px) rotate(${rest * (i - 2) * 10}deg)`
        : "";
    });
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  function reset() {
    cancel?.();
    schedule();
  }
  window.addEventListener("scroll", schedule, options);
  window.addEventListener("resize", reset, options);
  motion.addEventListener("change", reset, options);
  const observer = new ResizeObserver(schedule);
  observer.observe(document.body);
  schedule();
  return {
    insert(slug) {
      cancel?.();
      const source = disks
        .find((disk) => disk.dataset.disk === slug)
        ?.querySelector<HTMLElement>("[data-floppy]");
      if (source && slot && computer && motion.matches) {
        cancel = insertDisk(source, slot, computer, sound.click);
      } else {
        sound.click();
      }
    },
    dispose() {
      cancel?.();
      events.abort();
      cancelAnimationFrame(frame);
      observer.disconnect();
    },
  };
}
