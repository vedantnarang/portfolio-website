export function drawCamera(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(4, 0, 0, 4, 0, 0);
  const style = getComputedStyle(canvas);
  const lime = style.getPropertyValue("--color-signal");
  const ink = style.getPropertyValue("--color-camera-ink");
  const black = style.getPropertyValue("--color-camera-black");
  const metal = style.getPropertyValue("--color-camera-metal");
  const paper = style.getPropertyValue("--color-camera-paper");
  const dialEdge = style.getPropertyValue("--color-camera-dialedge");
  const rim = style.getPropertyValue("--color-camera-rim");
  const shade = style.getPropertyValue("--color-camera-shade");
  const seam = style.getPropertyValue("--color-camera-seam");
  const glass = style.getPropertyValue("--color-camera-glass");
  const grill = style.getPropertyValue("--color-camera-grill");
  const bezel = style.getPropertyValue("--color-camera-bezel");
  const grip = style.getPropertyValue("--color-camera-grip");
  const highlight = style.getPropertyValue("--color-camera-highlight");
  const button = style.getPropertyValue("--color-camera-button");
  const shutter = style.getPropertyValue("--color-camera-shutter");

  const rect = (x: number, y: number, w: number, h: number, c: string) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  };
  function disc(x: number, y: number, r: number, c: string) {
    for (let j = -r; j <= r; j++) {
      const d = Math.round(Math.sqrt(r * r - j * j));
      rect(x - d, y + j, d * 2 + 1, 1, c);
    }
  }
  function dial(x: number, w: number) {
    rect(x, 5, w, 10, ink);
    rect(x + 1, 4, w - 2, 2, metal);
    for (let i = 2; i < w; i += 3) rect(x + i, 6, 1, 7, dialEdge);
  }
  dial(22, 30);
  dial(156, 31);
  rect(193, 9, 17, 5, ink);
  rect(195, 7, 13, 4, lime);
  rect(2, 30, 220, 12, ink);
  rect(4, 32, 216, 7, metal);
  rect(12, 13, 200, 125, black);
  rect(8, 17, 208, 117, ink);
  rect(10, 15, 204, 118, rim);
  rect(11, 16, 202, 113, ink);
  rect(10, 16, 204, 20, shade);
  rect(12, 14, 200, 18, metal);
  rect(13, 14, 198, 2, paper);
  rect(11, 33, 202, 2, seam);
  rect(18, 19, 27, 13, ink);
  rect(21, 21, 21, 9, black);
  rect(23, 22, 9, 5, glass);
  rect(24, 22, 4, 2, paper);
  for (let i = 0; i < 6; i++) rect(53 + i * 3, 22, 1, 6, ink);
  ctx.font = "bold 7px monospace";
  ctx.fillStyle = ink;
  ctx.fillText("VN / 01", 119, 26);
  rect(161, 18, 46, 13, ink);
  for (let i = 0; i < 14; i++) rect(164 + i * 3, 20, 1, 9, grill);
  rect(15, 40, 148, 88, bezel);
  rect(16, 41, 146, 87, black);
  for (let y = 41; y < 128; y += 3) for (let x = 167; x < 211; x += 3) rect(x, y, 1, 1, grip);
  function key(x: number, y: number, r: number, c: string) {
    disc(x, y + 1, r + 1, black);
    disc(x, y - 1, r, highlight);
    disc(x, y, r, c);
  }
  key(178, 50, 7, button);
  disc(178, 50, 4, shutter);
  key(199, 50, 7, button);
  for (let i = -2; i <= 2; i += 2) rect(196, 50 + i, 7, 1, paper);
  key(188, 85, 19, button);
  key(188, 85, 10, lime);
  for (let j = -5; j <= 5; j++) rect(185, 85 + j, 9 - Math.floor(Math.abs(j) * 1.6), 1, ink);
  for (const sign of [-1, 1]) {
    rect(187, 85 + sign * 15, 3, 1, paper);
    rect(188 + sign * 15, 84, 1, 3, paper);
  }
  rect(175, 115, 26, 6, black);
  rect(177, 117, 15, 2, lime);
}
