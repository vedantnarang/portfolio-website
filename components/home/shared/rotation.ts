type Drag = { id: number; x: number; angle: number; width: number };

interface RotationOptions {
  signal: AbortSignal;
  radiansPerWidth: number;
  getAngle: () => number;
  onDrag: (angle: number) => void;
  onSpin: () => void;
}

export function bindRotation(
  button: HTMLButtonElement,
  { signal, radiansPerWidth, getAngle, onDrag, onSpin }: RotationOptions,
): void {
  let start: Drag | null = null;
  let dragged = false;
  function release() {
    if (start && button.hasPointerCapture(start.id)) button.releasePointerCapture(start.id);
    start = null;
  }

  button.addEventListener(
    "pointerdown",
    (event) => {
      if (!event.isPrimary || event.button !== 0 || start) return;
      button.setPointerCapture(event.pointerId);
      start = { id: event.pointerId, x: event.clientX, angle: getAngle(), width: button.clientWidth };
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
      if (dragged) onDrag(start.angle + (dx * radiansPerWidth) / start.width);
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
      onSpin();
    },
    { signal },
  );

  signal.addEventListener("abort", release, { once: true });
}
