import { describe, expect, test } from 'bun:test';

import { RESTING, roll } from '~/stage/wheel';
import { patch } from '~/utils/patch';

import type { Roll } from '~/stage/wheel';

type Event = readonly [delta: number, at: number];

/** When the slides turned, for a series of wheel events. */
const turns = (events: readonly Event[]): readonly number[] => {
  const wheel: { readonly roll: Roll } = { roll: RESTING };
  const turnedAt = events.map(([delta, at]) => patch(wheel, { roll: roll(wheel.roll, delta, at) }).roll.turnedAt);

  return [...new Set(turnedAt)].filter(Number.isFinite);
};

describe('wheel', () => {
  test('one notch turns one slide, in both directions', () => {
    expect(turns([[100, 0]])).toEqual([0]);
    expect(turns([[-100, 0]])).toEqual([0]);
  });

  test('a burst of notches is still one slide', () => {
    expect(turns([0, 40, 80, 120].map(at => [100, at] as const))).toEqual([0]);
  });

  test('rolling on turns the next slide when the first one has arrived', () => {
    expect(turns([0, 200, 400, 600, 800].map(at => [100, at] as const))).toEqual([0, 800]);
  });

  test('a swipe on a trackpad is one slide, however long its momentum lasts', () => {
    const swipe = [2, 9, 24, 60, 90, ...Array.from({ length: 80 }, (_, index) => 88 * 0.95 ** index)];

    expect(turns(swipe.map((delta, index) => [delta, index * 16] as const))).toHaveLength(1);
  });

  test('a slow finger adds up, and a slight touch does nothing', () => {
    expect(turns([0, 1, 2, 3, 4, 5, 6].map(index => [5 + (index % 2), index * 16] as const))).toHaveLength(1);
    expect(turns([[4, 0]])).toEqual([]);
  });
});
