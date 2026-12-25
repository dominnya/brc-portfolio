/*
 * The one file with loops and `let`: an exact Euclidean distance transform (Felzenszwalb) over half a million cells.
 * Written with array methods it takes several times longer, and the page would stutter whenever a word changes.
 */
const LONGEST = 2048;
const roots = new Int32Array(LONGEST);
const bounds = new Float64Array(LONGEST + 1);
const heights = new Float64Array(LONGEST);

interface Line {
  readonly start: number;
  readonly step: number;
  readonly length: number;
}

/** Turns one row or column of squared distances into the distances to its nearest parabola. */
function transformLine(cells: Float64Array, { start, step, length }: Line): void {
  for (let at = 0; at < length; at++) heights[at] = cells[start + at * step]!;
  let last = 0;
  roots[0] = 0;
  bounds[0] = -Infinity;
  bounds[1] = Infinity;
  for (let at = 1; at < length; at++) {
    let cross;
    do {
      const root = roots[last]!;
      cross = (heights[at]! - heights[root]! + at * at - root * root) / (2 * (at - root));
    } while (cross <= bounds[last]! && --last > -1);
    roots[++last] = at;
    bounds[last] = cross;
    bounds[last + 1] = Infinity;
  }
  for (let at = 0, near = 0; at < length; at++) {
    while (bounds[near + 1]! < at) near++;
    const root = roots[near]!;
    cells[start + at * step] = (at - root) ** 2 + heights[root]!;
  }
}

/** How far every pixel of an RGBA picture is from its nearest opaque one, times `scale`. */
export function distanceField(pixels: Uint8ClampedArray, width: number, height: number, scale: number): Float32Array {
  const cells = new Float64Array(width * height);
  const field = new Float32Array(width * height);
  for (let cell = 0; cell < cells.length; cell++) {
    const cover = pixels[cell * 4 + 3]! / 255;
    cells[cell] = cover >= 1 ? 0 : cover <= 0 ? 1e12 : Math.max(0, 0.5 - cover) ** 2;
  }
  for (let column = 0; column < width; column++) transformLine(cells, { start: column, step: width, length: height });
  for (let row = 0; row < height; row++) transformLine(cells, { start: row * width, step: 1, length: width });
  for (let cell = 0; cell < cells.length; cell++) field[cell] = Math.min(Math.sqrt(cells[cell]!) * scale, 999);
  return field;
}

/** Two fields in one, cell by cell, for a two-channel texture. */
export function interleave(first: Float32Array, second: Float32Array): Float32Array {
  const both = new Float32Array(first.length * 2);
  for (let cell = 0; cell < first.length; cell++) {
    both[cell * 2] = first[cell]!;
    both[cell * 2 + 1] = second[cell]!;
  }
  return both;
}
