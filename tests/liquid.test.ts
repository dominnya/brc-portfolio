import { describe, expect, test } from 'bun:test';

import { distanceField } from '~/liquid/distance-field';
import { govern, NEW_GOVERNOR } from '~/liquid/governor';
import { followPointer, movePointer, RESTING_POINTER } from '~/liquid/pointer';
import { range } from '~/utils/math';

import type { Governor } from '~/liquid/governor';

/** Feeds the governor the same gap for a number of frames. */
const run = (governor: Governor, gap: number, frames: number, software = false): Governor =>
  range(frames).reduce(state => govern(state, { gap, busy: false, software }), governor);

describe('governor', () => {
  test('leaves a smooth page alone', () => {
    expect(run(NEW_GOVERNOR, 8, 240).level).toBe(0);
  });

  test('steps down once the median of a window is too slow', () => {
    expect(run(NEW_GOVERNOR, 40, 23).level).toBe(0);
    expect(run(NEW_GOVERNOR, 40, 24)).toMatchObject({ level: 1, skip: 8, before: 40 });
  });

  test('goes back to full resolution when the browser itself is capped', () => {
    expect(run(NEW_GOVERNOR, 33, 24 + 8 + 24)).toMatchObject({ level: 0, off: true });
  });

  test('gives up only when the lowest level is still far too slow', () => {
    expect(run(NEW_GOVERNOR, 60, 24 * 4 + 8 * 3).gaveUp).toBe(true);
    expect(run(NEW_GOVERNOR, 41, 24 * 4 + 8 * 3, true).gaveUp).toBe(false);
  });
});

describe('pointer', () => {
  const event = { clientX: 100, clientY: 50, pointerType: 'mouse', buttons: 0 } as PointerEvent;

  test('starts where the real pointer is after a break', () => {
    expect(followPointer(RESTING_POINTER, event, 0)).toMatchObject({ at: [100, 50], speed: [0, 0], busy: false });
  });

  test('trails behind while it moves', () => {
    const near = followPointer(RESTING_POINTER, event, 0);
    const moved = movePointer(followPointer(near, { ...event, clientX: 200 } as PointerEvent, 16), 0.016);

    expect(moved.at[0]).toBeGreaterThan(100);
    expect(moved.at[0]).toBeLessThan(200);
    expect(moved.speed[0]).toBeGreaterThan(0);
  });
});

test('the distance field is the exact distance to the nearest opaque pixel', () => {
  const [width, height] = [9, 7];
  const pixels = new Uint8ClampedArray(width * height * 4);

  pixels.set([255], (3 * width + 4) * 4 + 3);

  const field = distanceField(pixels, width, height, 1);

  range(width * height).forEach(cell => {
    const expected = Math.hypot((cell % width) - 4, Math.floor(cell / width) - 3);

    expect(field[cell]).toBeCloseTo(expected, 5);
  });
});
