interface Voxel {
  x: number;
  y: number;
  z: number;
  w: number;
  h: number;
  d: number;
  colour: number;
}

/* A small voxel model in world units. Feet stay planted across all three builds. */
export function buildCharacter(stage: number, paint: (name: string) => number): Voxel[] {
  const blocks: Voxel[] = [];
  function box(x: number, y: number, z: number, w: number, h: number, d: number, colour: number) {
    blocks.push({ x, y, z, w, h, d, colour });
  }
  const ink = paint("portrait-ink"),
    hair = paint("portrait-hair"),
    shine = paint("portrait-shine"),
    skin = paint("portrait-skin"),
    blush = paint("portrait-blush");
  const lime = paint("signal"),
    white = paint("portrait-white"),
    navy = paint("portrait-navy"),
    denim = paint("portrait-denim");
  const jacket = [lime, paint("portrait-shirt"), navy][stage];
  const legs = stage === 0 ? denim : navy;
  const growth = stage === 2 ? 3 : stage;
  const waist = 8 + growth * 0.45,
    shoulder = waist + 7,
    head = shoulder + 6;
  const offset = (3 - growth) * 0.45;

  // Plinth, trainers, trouser cuffs and sleeves.
  box(0, -1, 0, 16, 1.6, 13, ink);
  box(0, -0.23, 0, 16.1, 0.46, 13.1, lime);
  box(0, waist + 3, 0, 8, 8, 5, jacket);
  for (const side of [-1, 1]) {
    const x = side * 2.1;
    box(x, waist / 2, 0, 3.7, waist, 4, legs);
    box(x, 1, 0.7, 3.9, 2, 6, stage === 2 ? hair : ink);
    box(x, 0.35, 0.7, 4, 0.7, 6.1, stage === 2 ? ink : white);
    box(x, 2.35, 0, 3.8, 0.7, 4.1, stage === 0 ? navy : legs);
    box(side * 5.25, waist + 3, 0, 2.5, 7, 4, jacket);
    box(side * 5.25, waist - 0.65, 0.2, 2.35, 2.5, 3.4, skin);
    box(side * 5.25, waist + 0.25, 0, 2.6, 1, 4.15, stage === 2 ? white : jacket);
    if (stage === 0) {
      box(side * 3, waist + 4, 0, 1.25, 6.5, 5.6, navy);
      box(side * 3, waist + 2, 2.9, 1.25, 0.8, 0.35, white);
    }
  }
  if (stage === 0) {
    box(0, waist + 3, -4, 9, 9, 3.8, denim);
    box(0, waist + 2, -6, 7, 4, 1.4, navy);
    box(0, shoulder, -2, 9.1, 2, 5, lime);
    box(0, waist + 1, 2.55, 4, 0.9, 0.3, paint("portrait-trim"));
  } else if (stage === 1) {
    for (const side of [-1, 1]) {
      box(side * 1.65, shoulder - 0.5, 2.55, 2, 1.35, 0.5, white);
      box(side * 1, shoulder - 2, 2.7, 0.45, 2.8, 0.3, navy);
    }
    box(0, waist + 2.4, 2.95, 2.4, 2.8, 0.4, white);
    box(0, waist + 3, 3.18, 1.65, 0.6, 0.1, navy);
  } else {
    box(0, waist + 3.5, 2.55, 2.7, 7, 0.3, white);
    box(0, shoulder - 2, 2.8, 1, 4, 0.3, ink);
    for (let i = 0; i < 3; i++)
      for (const side of [-1, 1])
        box(
          side * (2 - i * 0.55),
          shoulder - 1 - i * 1.4,
          2.95,
          1.2,
          1.6,
          0.35,
          paint("portrait-lapel"),
        );
    box(2.8, waist + 3.7, 2.75, 1.4, 0.6, 0.3, lime);
  }

  // Keep the same tapered jaw and side part through all three chapters.
  function face(x: number, y: number, z: number, w: number, h: number, d: number, colour: number) {
    box(x, head + y, z + offset, w, h, d, colour);
  }
  box(0, shoulder + 0.4, 0, 4, 3, 4, skin);
  face(0, 1.3, 0, 9.6, 6.4, 8, skin);
  face(0, -2.65, 0, 8.7, 1.5, 8, skin);
  const stubble = [skin, paint("portrait-shadow"), paint("portrait-beard")][stage];
  face(0, -3.7, 0, 7.4, 1, 7.95, stubble);
  face(0, -4.35, 0.2, 5.6, 0.7, 7.5, stubble);

  face(0, 2, -3.4, 10.2, 7, 2.2, hair);
  face(0, 4.9, 0, 10.6, 2.3, 8.8, hair);
  face(-0.55, 6, 0.2, 8.3, 1.4, 7.6, hair);
  face(-0.6, 4.65, 4, 7.4, 2.3, 1.8, hair);
  face(4, 4, 3.8, 2, 1.9, 1.4, hair);
  for (let i = 0; i < 3; i++) {
    const x = 1.7 - i * 2,
      y = 4.43 - i * 0.47;
    face(x, y, 4.55, 2.3, 1.8, 1, hair);
    face(x - 0.45, y + 1.05, 4.93, 2.1, 0.32, 0.3, shine);
  }
  face(-4, 3.12, 4, 1.5, 2, 1.6, hair);
  for (const side of [-1, 1]) {
    face(side * 4.8, 2.4, -0.6, 1, 4.5, 8, hair);
    face(side * 4.8, 0.4, 2.5, 0.7, 2, 1.8, hair);
    face(side * 5, -0.8, 0.3, 1.3, 2.5, 2, skin);
    face(side * 2.05, 0.05, 4.1, 1.35, 1.18, 0.35, hair);
    face(side * 2.05 - 0.26, 0.32, 4.32, 0.36, 0.34, 0.15, white);
    face(side * 2.05, 1.42, 4.15, 2.35, 0.62, 0.45, hair);
    face(side * 3.38, 1.23, 4.13, 0.5, 0.44, 0.4, hair);
    face(side * 3.35, -1.24, 4.02, 1, 0.42, 0.12, blush);
  }
  face(0, -0.85, 4.32, 1.1, 1.25, 1, skin);
  const smile = stage === 2 ? 1.1 : 1.65,
    lip = paint("portrait-lip");
  face(0, -2.65, 4.08, smile * 2, stage === 2 ? 0.38 : 0.95, 0.26, lip);
  if (stage !== 2) face(0, -2.52, 4.23, 2.75, 0.48, 0.12, white);
  for (const side of [-1, 1]) face(side * (smile + 0.23), -2.26, 4.08, 0.52, 0.43, 0.26, lip);
  return blocks;
}
