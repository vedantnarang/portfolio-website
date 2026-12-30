import { MOTION_OK, isBelowFold } from "@/lib/gsap";

const ROWS = 3;
const GAP = 2;

// Milliseconds. Each stage starts when the one before it ends.
const HOLD = 250;
const SWEEP = 950;
const MOVE = 420;
const SETTLE = 280;
const END = HOLD + SWEEP + MOVE + SETTLE;

type Sector = { color: string; from: [x: number, y: number]; to: [x: number, y: number]; leaves: number };
type Disk = { width: number; height: number; size: number; well: string; head: string; sectors: Sector[] };

function progress(time: number, start: number, duration: number) {
  return Math.min(1, Math.max(0, (time - start) / duration));
}

function easeOut(t: number) {
  return 1 - (1 - t) ** 4;
}

// Seeded, so a disk is fragmented the same way every time it is measured.
function shuffledIndexes(length: number) {
  const order = Array.from({ length }, (_, index) => index);
  let seed = 7;
  for (let i = length - 1; i > 0; i--) {
    seed = (seed * 16807) % 2147483647;
    const j = seed % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

/** Cuts the finished bar into sectors and gives each one a scattered starting slot. */
function readDisk(strip: HTMLElement, canvas: HTMLCanvasElement): Disk {
  const { clientWidth: width, clientHeight: height } = strip;
  const size = height / ROWS;
  const columns = Math.max(1, Math.round(width / size));
  const segments = Array.from(strip.querySelectorAll<HTMLElement>("[data-segment]"), (segment) => ({
    end: segment.offsetLeft + segment.offsetWidth,
    color: getComputedStyle(segment).backgroundColor,
  }));
  const slot = (index: number): [number, number] => [
    (Math.floor(index / ROWS) * width) / columns,
    (index % ROWS) * size,
  ];
  const { backgroundColor: well } = getComputedStyle(strip);
  const { color: head } = getComputedStyle(canvas);
  const sectors = shuffledIndexes(columns * ROWS).map((start, index) => {
    const to = slot(index);
    const segment = segments.find(({ end }) => end > to[0] + size / 2) ?? segments[segments.length - 1];
    return { color: segment.color, from: slot(start), to, leaves: HOLD + (to[0] / width) * SWEEP };
  });
  return { width, height, size: width / columns, well, head, sectors };
}

/** Every frame depends only on the time, so dropped frames never change the result. */
function drawFrame(context: CanvasRenderingContext2D, disk: Disk, time: number) {
  const { width, height, size, well, head, sectors } = disk;
  const settle = progress(time, HOLD + SWEEP + MOVE, SETTLE);
  const gap = GAP * (1 - settle);
  context.fillStyle = well;
  context.fillRect(0, 0, width, height);
  // Sectors on the left leave first. Drawing them last keeps moving ones on top.
  for (let i = sectors.length - 1; i >= 0; i--) {
    const { color, from, to, leaves } = sectors[i];
    const t = easeOut(progress(time, leaves, MOVE));
    context.fillStyle = color;
    context.fillRect(
      from[0] + (to[0] - from[0]) * t + gap / 2,
      from[1] + (to[1] - from[1]) * t + gap / 2,
      size - gap,
      height / ROWS - gap,
    );
  }
  const sweep = progress(time, HOLD, SWEEP);
  if (sweep > 0 && sweep < 1) {
    context.fillStyle = head;
    context.fillRect(sweep * width - 1, 0, 2, height);
  }
  // Sectors are whole blocks. Fading them out reveals the exact proportions underneath.
  context.canvas.style.opacity = String(1 - settle);
}

/** Shows the bar as a fragmented disk, then sorts it once it scrolls into view. */
export function defragOnEntry(strip: HTMLElement, canvas: HTMLCanvasElement): () => void {
  const motion = window.matchMedia(MOTION_OK);
  const context = canvas.getContext("2d");
  if (!context || !motion.matches || !isBelowFold(strip) || typeof IntersectionObserver === "undefined") {
    return () => {};
  }
  const ratio = Math.min(2, window.devicePixelRatio);
  let frame = 0;

  function measure(surface: CanvasRenderingContext2D) {
    const disk = readDisk(strip, canvas);
    canvas.width = disk.width * ratio;
    canvas.height = disk.height * ratio;
    surface.scale(ratio, ratio);
    drawFrame(surface, disk, 0);
    return disk;
  }

  function stop() {
    cancelAnimationFrame(frame);
    observer.disconnect();
    resize.disconnect();
    motion.removeEventListener("change", stop);
    // Setting the width also clears the canvas, which uncovers the real bar.
    canvas.width = 0;
  }

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const started = performance.now();
      const tick = (now: number) => {
        const time = Math.max(0, now - started);
        if (time >= END) return stop();
        drawFrame(context, disk, time);
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    },
    { rootMargin: "0px 0px -18% 0px" },
  );
  let disk = measure(context);
  const resize = new ResizeObserver(() => {
    disk = measure(context);
  });
  resize.observe(strip);
  observer.observe(strip);
  motion.addEventListener("change", stop);
  return stop;
}
