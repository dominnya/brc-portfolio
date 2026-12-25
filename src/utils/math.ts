export type Point = readonly [across: number, down: number];

export const clamp = (value: number, low = 0, high = 1): number => Math.min(high, Math.max(low, value));

export const mix = (from: number, to: number, share: number): number => from + (to - from) * share;

/** The share of a gap that closes in `seconds` when it shrinks at `speed`, whatever the frame rate. */
export const approach = (speed: number, seconds: number): number => 1 - Math.exp(-seconds * speed);

/** Eases in and out, with no jump in speed or acceleration at either end. */
export const smootherstep = (value: number): number => value ** 3 * (value * (value * 6 - 15) + 10);

/** The numbers from 0 up to `count`. */
export const range = (count: number): readonly number[] => Array.from({ length: count }, (_, index) => index);

/** The item with the smallest score. */
export const closest = <Item>(items: readonly Item[], score: (item: Item) => number): Item | undefined =>
  items.reduce<Item | undefined>(
    (best, item) => (best === undefined || score(item) < score(best) ? item : best),
    undefined
  );
