import { MARBLES } from '~/theme/outfits';

import type { View, World } from '~/liquid/types';
import type { Marble, MarbleName, Temper } from '~/theme/outfits';

export interface Palette extends Temper {
  /** The same paints in three orders, as RGB. A window's `turn` picks one. */
  readonly turns: readonly Float32Array[];
}

const ORDERS = [
  [0, 1, 2, 3, 4],
  [0, 2, 3, 1, 4],
  [0, 3, 1, 2, 4],
] as const;

const toRgb = (hex: string): readonly number[] =>
  [1, 3, 5].map(start => parseInt(hex.slice(start, start + 2), 16) / 255);

const toPalette = ({ paints, temper }: Marble): Palette => ({
  ...temper,
  turns: ORDERS.map(order => new Float32Array(order.flatMap(index => toRgb(paints[index])))),
});

export const PALETTES = Object.fromEntries(
  Object.entries(MARBLES).map(([name, marble]) => [name, toPalette(marble)])
) as Readonly<Record<MarbleName, Palette>>;

/** The palette a window is painted with right now. */
export function paletteOf(world: World, view: View): Palette {
  return PALETTES[view.marble ?? world.outfit];
}

/** The five paints of a window, in its own order. */
export function paintsOf(world: World, view: View): Float32Array {
  return paletteOf(world, view).turns[view.turn]!;
}
