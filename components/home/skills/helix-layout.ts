const ANGLE_STEP = 0.56;
const MAX_RADIUS = 138;
const LABEL_INSET = 66;

function place(label: HTMLElement, x: number, y: number, depth: number) {
  const d = (depth + 1) / 2;
  const scale = (0.74 + 0.26 * d).toFixed(3);
  label.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${scale})`;
  label.style.opacity = (0.28 + 0.72 * d).toFixed(3);
  const layer = String(Math.round(d * 10));
  if (label.style.zIndex !== layer) label.style.zIndex = layer;
}

// Capture the nodes and vertical spacing on resize. Drawing never measures the DOM.
export function layoutHelix(
  frame: HTMLElement,
  width: number,
  height: number,
): (angle: number) => void {
  const radius = Math.max(0, Math.min(MAX_RADIUS, width / 2 - LABEL_INSET));
  const gap = (height - 36) / (frame.childElementCount - 1);
  const rows = Array.from(frame.children, (row, index) => {
    const [bright, rung, other] = row.querySelectorAll<HTMLElement>("span, i");
    return { bright, rung, other, phase: index * ANGLE_STEP, y: 8 + index * gap };
  });

  return (angle) => {
    for (const { bright, rung, other, phase, y } of rows) {
      const x = Math.cos(phase + angle) * radius;
      const depth = Math.sin(phase + angle);
      place(bright, x, y, depth);
      place(other, -x, y, -depth);
      const scale = (2 * Math.abs(x)) / width;
      rung.style.transform = `translateY(${(y + 10).toFixed(1)}px) scaleX(${scale.toFixed(4)})`;
    }
  };
}
