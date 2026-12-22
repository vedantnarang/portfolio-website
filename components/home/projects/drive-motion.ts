import { MOTION_OK } from "@/lib/gsap";
import type { ProjectSlug } from "@/data/projects";

function insertDisk(source: HTMLElement, slot: HTMLElement) {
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
  copy.classList.remove("relative");
  copy.removeAttribute("data-floppy");
  copy.classList.add(
    "pointer-events-none",
    "absolute",
    "left-[5%]",
    "top-1/2",
    "z-10",
    "w-9/10",
    "origin-top",
    "text-carbon",
  );
  slot.append(copy);
  const dx = a.left + a.width / 2 - b.left - b.width / 2,
    dy = a.top - b.top - b.height / 2;
  const scale = source.offsetWidth / copy.offsetWidth;
  const rotation = new DOMMatrix(getComputedStyle(source).transform);
  const roll = (Math.atan2(rotation.b, rotation.a) * 180) / Math.PI;
  const lift = Math.min(68, Math.hypot(dx, dy) * 0.15);
  const frames = Array.from({ length: 33 }, (_, i) => {
    const t = i / 32,
      u = Math.min(1, t / 0.75);
    const travel = u * u * (3 - 2 * u),
      remaining = 1 - travel;
    const x = dx * remaining,
      y = dy * remaining - 4 * lift * travel * remaining;
    const tilt = 90 * t * t * (3 - 2 * t),
      size = scale + (1 - scale) * travel;
    return {
      transform: `translate(${x}px,${y}px) perspective(1600px) rotateX(${tilt}deg) rotateZ(${roll * remaining}deg) scale(${size})`,
      opacity: Math.min(1, (1 - t) * 12),
    };
  });
  const flight = copy.animate(frames, { duration: 680 });
  flight.onfinish = flight.oncancel = () => copy.remove();
  return () => {
    flight.cancel();
    copy.remove();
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
      if (source && slot && motion.matches) cancel = insertDisk(source, slot);
    },
    dispose() {
      cancel?.();
      events.abort();
      cancelAnimationFrame(frame);
      observer.disconnect();
    },
  };
}
