import { buildCharacter } from "./portrait-model";

// Orthographic depth buffer so overlapping voxels occlude correctly at any angle.
export function portraitRenderer(
  canvas: HTMLCanvasElement,
): ((stage: number, angle: number) => void) | null {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const styles = getComputedStyle(canvas);
  const paint = (name: string) =>
    Number.parseInt(styles.getPropertyValue(`--color-${name}`).trim().slice(1), 16);
  const size = canvas.width,
    unit = size / 36;
  const image = ctx.createImageData(size, size);
  const depth = new Float32Array(size * size);
  const models = [0, 1, 2].map((stage) => buildCharacter(stage, paint));
  function quad(center: number[], u: number[], v: number[], colour: number, light: number) {
    const [x, y, z] = center;
    const det = u[0] * v[1] - u[1] * v[0];
    if (Math.abs(det) < 0.01) return;
    const dx = Math.abs(u[0]) + Math.abs(v[0]),
      dy = Math.abs(u[1]) + Math.abs(v[1]);
    const red = (colour >> 16) * light,
      green = ((colour >> 8) & 255) * light,
      blue = (colour & 255) * light;
    const right = Math.min(size, x + dx),
      bottom = Math.min(size, y + dy);
    for (let j = Math.max(0, Math.ceil(y - dy)); j < bottom; j++) {
      for (let i = Math.max(0, Math.ceil(x - dx)); i < right; i++) {
        const a = ((i - x) * v[1] - (j - y) * v[0]) / det;
        const b = ((j - y) * u[0] - (i - x) * u[1]) / det;
        if (Math.abs(a) > 1 || Math.abs(b) > 1) continue;
        const k = j * size + i,
          distance = z + a * u[2] + b * v[2];
        if (distance <= depth[k]) continue;
        depth[k] = distance;
        image.data[k * 4] = red;
        image.data[k * 4 + 1] = green;
        image.data[k * 4 + 2] = blue;
        image.data[k * 4 + 3] = 255;
      }
    }
  }
  return function draw(stage: number, angle: number) {
    const c = Math.cos(angle),
      s = Math.sin(angle),
      t = 0.23,
      v = Math.sqrt(1 - t * t);
    const axes = [
      [c, t * s, v * s],
      [0, -v, t],
      [-s, t * c, v * c],
    ];
    depth.fill(-Infinity);
    image.data.fill(0);
    for (const { x, y, z, w, h, d, colour } of models[stage]) {
      const center = [
        size / 2 + unit * (x * c - z * s),
        size * 0.87 + unit * ((x * s + z * c) * t - y * v),
        (x * s + z * c) * v + y * t,
      ];
      const sides = axes.map(([a, b, e], i) => {
        const half = [w, h, d][i] / 2;
        return [a * half * unit, b * half * unit, e * half];
      });
      sides.forEach((side, i) => {
        const sign = Math.sign(side[2]);
        const light = i === 1 ? 1.12 : 0.83 - 0.23 * axes[i][0] * sign + 0.1 * Math.abs(axes[i][2]);
        quad(
          center.map((n, k) => n + side[k] * sign),
          sides[(i + 1) % 3],
          sides[(i + 2) % 3],
          colour,
          light,
        );
      });
    }
    ctx.putImageData(image, 0, 0);
  };
}
