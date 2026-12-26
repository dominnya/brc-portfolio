import { DOTS, REPOSITORIES } from '~/content/repositories';

import type { Repository } from '~/content/repositories';
import type { Point } from '~/utils/math';

/** A target around the circle: two cells that are about to divide, one behind the other. */
export interface Tech {
  readonly name: string;
  readonly uses: number;
  /** The inner cell, which the line goes to, and the middle between both cells. In percent of the circle's box. */
  readonly spot: Point;
  readonly seat: Point;
  /** Which way is out: in degrees from the top, and as a direction. */
  readonly turn: number;
  readonly out: Point;
  /** Where the name goes: next to the outer cell, or under it when there is no room at the side. */
  readonly label: 'right' | 'left' | 'under';
}

/** How far out they are. The circle itself is at 50. */
const SPOT = 57;
const SEAT = 60.75;

const at = (reach: number, [across, down]: Point): Point => [50 + reach * across, 50 + reach * down];

const labelAt = (across: number): Tech['label'] => {
  if (Math.abs(across) > 0.7) return 'under';

  // The very top one keeps clear of the outfit bar, which hangs on the right.
  return across < 0.01 ? 'left' : 'right';
};

/** The targets, spread evenly from the top, with how many projects use each. */
export function arrangeTechs(names: readonly string[], repositories: readonly Repository[]): readonly Tech[] {
  return names.map((name, index, { length }) => {
    const angle = (index / length) * Math.PI * 2 - Math.PI / 2;
    const out: Point = [Math.cos(angle), Math.sin(angle)];

    return {
      name,
      uses: repositories.filter(({ stack }) => stack.includes(name)).length,
      spot: at(SPOT, out),
      seat: at(SEAT, out),
      turn: (angle * 180) / Math.PI + 90,
      out,
      label: labelAt(out[0]),
    };
  });
}

export const TECHS = arrangeTechs(DOTS, REPOSITORIES);

/** The projects built with everything on the list. */
export function builtWith(names: readonly string[]): readonly Repository[] {
  return REPOSITORIES.filter(({ stack }) => names.every(name => stack.includes(name)));
}

/** Whether nothing was built with this technology and all of the picked ones. */
export const isDeadEnd = (picked: readonly string[], name: string): boolean =>
  !picked.includes(name) && !builtWith([...picked, name]).length;
