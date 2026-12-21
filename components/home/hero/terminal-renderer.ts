const tau = 2 * Math.PI;

export function createTerminalRenderer(
  ctx: CanvasRenderingContext2D,
): (angle: number, scroll: number) => void {
  const styles = getComputedStyle(ctx.canvas);
  const ink = styles.getPropertyValue("--color-carbon").trim();
  const green = styles.getPropertyValue("--color-signal").trim();
  const paper = styles.getPropertyValue("--color-mist").trim();
  function panel(
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
    fill: string | CanvasPattern,
    line = 0,
  ) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
    if (line) {
      ctx.lineWidth = line;
      ctx.strokeStyle = ink;
      ctx.stroke();
    }
  }
  function circle(x: number, y: number, r: number, fill: string) {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, tau);
    ctx.fill();
  }
  // Print a perforated side panel once, then project it with the case.
  function createVents() {
    const mesh = document.createElement("canvas");
    mesh.width = mesh.height = 24;
    const tile = mesh.getContext("2d");
    if (!tile) return green;
    tile.fillStyle = green;
    tile.fillRect(0, 0, 24, 24);
    tile.fillStyle = ink;
    tile.beginPath();
    tile.arc(12, 12, 8, 0, tau);
    tile.fill();
    return ctx.createPattern(mesh, "repeat") ?? green;
  }
  const vents = createVents();
  function display() {
    panel(36, 36, 608, 445, 38, ink);
    ctx.strokeStyle = green;
    ctx.lineWidth = 44;
    ctx.beginPath();
    ctx.moveTo(172, 146);
    ctx.lineTo(284, 258);
    ctx.lineTo(172, 370);
    ctx.stroke();
    panel(333, 353, 155, 40, 0, green);
    for (let i = 0; i < 3; i++) circle(72 + 39 * i, 535, 12, ink);
    panel(457, 514, 176, 42, 21, ink);
    panel(592, 524, 26, 22, 8, green);
  }
  function back() {
    for (let i = 0; i < 11; i++) panel(64, 60 + i * 32, 552, 15, 7, ink);
    panel(60, 454, 560, 85, 10, ink);
    for (let i = 0; i < 5; i++) panel(90 + i * 110, 471, 60, 48, 4, green);
  }
  // Orthographic projection. The screen, chassis and rear panel slide
  // apart along the same depth axis as the reader leaves the introduction.
  return function draw(angle: number, scroll: number) {
    const separation = scroll * 130;
    const yaw = angle + scroll * 1.36;
    const c = Math.cos(yaw),
      s = Math.sin(yaw),
      tilt = 0.42 + scroll * 0.17;
    const vertical = Math.sqrt(1 - tilt * tilt);
    const scale = 1 - scroll * 0.21;
    ctx.clearRect(0, 0, 1080, 1080);
    ctx.save();
    ctx.translate(540, 496);
    ctx.beginPath();
    for (let y = -6; y <= 6; y++)
      for (let x = -40; x <= 40; x++) {
        const r = 3.8 * (1 - (x / 41) ** 2 - (y / 7) ** 2);
        if (r > 0) {
          ctx.moveTo(x * 9 + r, 502 + y * 7);
          ctx.arc(x * 9, 502 + y * 7, r, 0, tau);
        }
      }
    ctx.fillStyle = ink;
    ctx.fill();
    ctx.scale(scale, scale);
    ctx.lineJoin = "round";
    function face(
      x: number,
      y: number,
      z: number,
      ux: number,
      uz: number,
      verticalFace: boolean,
      paint: () => void,
    ) {
      ctx.save();
      const a = c * ux + s * uz,
        b = tilt * (s * ux - c * uz);
      ctx.transform(
        a,
        b,
        verticalFace ? 0 : -s,
        verticalFace ? vertical : c * tilt,
        c * x + s * z,
        tilt * (s * x - c * z) + vertical * y,
      );
      paint();
      ctx.restore();
    }
    function slab(z: number, depth: number, index: number) {
      face(-340, -295, z + depth, 1, 0, false, () => {
        panel(0, 0, 680, depth, 0, index === 1 ? green : paper, 6);
        if (index === 1) for (let i = 0; i < 16; i++) panel(86 + i * 33, 48, 17, 152, 8, ink);
      });
      face(s > 0 ? 340 : -340, -295, z, 0, 1, true, () => {
        panel(0, 0, depth, 590, 0, index === 1 ? vents : green, 6);
        if (index === 1) {
          panel(33, 100, depth - 66, 390, 8, ink);
          for (let i = 0; i < 12; i++) panel(60, 130 + i * 29, depth - 120, 9, 4, green);
        } else {
          for (const y of [44, 546]) circle(depth / 2, y, 12, ink);
        }
      });
      face(c > 0 ? -340 : 340, -295, c > 0 ? z : z + depth, c > 0 ? 1 : -1, 0, true, () => {
        panel(0, 0, 680, 590, 0, index === 1 ? ink : green, 6);
        if (index === 0 && c > 0) display();
        if (index === 2 && c < 0) back();
      });
    }
    const layers: [number, number][] = [
      [-222 - separation, 102],
      [-112, 248],
      [144 + separation, 78],
    ];
    for (const i of c > 0 ? [2, 1, 0] : [0, 1, 2]) slab(...layers[i], i);
    ctx.restore();
  };
}
