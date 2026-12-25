import { REPOSITORIES } from '~/content/repositories';

import type { Repository } from '~/content/repositories';
import type { Point } from '~/utils/math';

/** A dot on the circle. */
export interface Tech {
  readonly name: string;
  readonly uses: number;
  /** On the circle, in percent of its box. */
  readonly spot: Point;
  /** Where the name goes: right of the dot, left of it, or underneath when the dot is near the very bottom. */
  readonly label: 'right' | 'left' | 'low';
}

/** The circle is for what I really use. */
const LEAST_USES = 3;

const labelAt = (angle: number): Tech['label'] => {
  if (Math.abs(Math.cos(angle)) < 0.15 && Math.sin(angle) > 0) return 'low';
  return Math.cos(angle) < 0 ? 'left' : 'right';
};

/** Every technology with enough projects, most used first, spread evenly around the circle. */
export function arrangeTechs(repositories: readonly Repository[]): readonly Tech[] {
  const uses = Map.groupBy(
    repositories.flatMap(({ stack }) => stack),
    name => name
  );
  return [...uses]
    .map(([name, { length }]) => ({ name, uses: length }))
    .filter(tech => tech.uses >= LEAST_USES)
    .toSorted((first, second) => second.uses - first.uses)
    .map((tech, index, { length }) => {
      const angle = (index / length) * Math.PI * 2 - Math.PI / 2 + Math.PI / length;
      return { ...tech, spot: [50 + 50 * Math.cos(angle), 50 + 50 * Math.sin(angle)], label: labelAt(angle) };
    });
}

export const TECHS = arrangeTechs(REPOSITORIES);

/** The projects built with everything on the list. */
export function builtWith(names: readonly string[]): readonly Repository[] {
  return REPOSITORIES.filter(({ stack }) => names.every(name => stack.includes(name)));
}
