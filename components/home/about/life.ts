const ROWS = 7;
const SEED = [
  [0, 0],
  [1, 0],
  [-1, 0],
  [0, -1],
  [1, 1],
  [2, 0],
  [-1, -1],
] as const;

// Weeks run left to right, with Sunday first in each column.
function neighbor(index: number, dx: number, dy: number, width: number): number {
  const column = (Math.floor(index / ROWS) + dx + width) % width;
  const row = ((index % ROWS) + dy + ROWS) % ROWS;
  return column * ROWS + row;
}

export function seedLife(levels: readonly number[], seed: number): Uint8Array {
  const cells = Uint8Array.from(levels, (level) => Number(level > 0));
  for (const [dx, dy] of SEED) {
    cells[neighbor(seed, dx, dy, cells.length / ROWS)] = 1;
  }
  return cells;
}

export function nextGeneration(cells: Uint8Array): Uint8Array {
  const width = cells.length / ROWS;
  return cells.map((alive, index) => {
    let neighbors = 0;
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        if (dx || dy) neighbors += cells[neighbor(index, dx, dy, width)];
      }
    }
    return Number(neighbors === 3 || (alive === 1 && neighbors === 2));
  });
}
