import { describe, expect, test } from 'bun:test';

import { insetFace } from '~/features/jobs/sprays/blocks';
import { flightView, headingAt, positionAt } from '~/features/phone/flight/flight-view';
import { ROUTE } from '~/features/phone/flight/map-data';
import { legProgress } from '~/features/phone/flight/progress';
import { arrangeTechs, builtWith, TECHS } from '~/features/stack/techs';
import { splat } from '~/utils/splat';

const corners = (shape: string): number => shape.split(',').length;

describe('stack', () => {
  test('only technologies with three projects or more get a dot, most used first', () => {
    const uses = TECHS.map(tech => tech.uses);
    expect(TECHS[0]?.name).toBe('TypeScript');
    expect(Math.min(...uses)).toBeGreaterThanOrEqual(3);
    expect(uses).toEqual(uses.toSorted((first, second) => second - first));
  });

  test('dots sit on the circle', () => {
    TECHS.forEach(({ spot }) => expect(Math.hypot(spot[0] - 50, spot[1] - 50)).toBeCloseTo(50));
    expect(arrangeTechs([])).toEqual([]);
  });

  test('a combo finds the projects built with all of it', () => {
    const names = builtWith(['Fastify', 'discord.js']).map(({ name }) => name);
    expect(names).toEqual(['Storona', 'Civ6ranked', 'nikita-2016']);
  });
});

describe('flight', () => {
  test('leaves from Kazan, lands in Tbilisi, and heads south-south-west', () => {
    expect(positionAt(0)).toEqual(ROUTE[0]!);
    expect(positionAt(1)).toEqual(ROUTE.at(-1)!);
    expect((headingAt(0.5) + 360) % 360).toBeCloseTo(193, -1);
  });

  test('counts down the distance', () => {
    expect(flightView('window', 0).left).toBe('1580 km to go');
    expect(flightView('window', 1).left).toBe('Landed');
  });

  test('every section is one equal leg, however tall it is', () => {
    const marks = [0, 100, 1000];
    expect([0, 50, 100, 550, 1000].map(here => legProgress(marks, here))).toEqual([0, 0.25, 0.5, 0.75, 1]);
  });
});

describe('sprays', () => {
  test('a face shrinks by the same margin on every side', () => {
    const square = [
      [0, 0],
      [10, 0],
      [10, 10],
      [0, 10],
    ] as const;
    expect(insetFace(square, 1)).toEqual([
      [1, 1],
      [9, 1],
      [9, 9],
      [1, 9],
    ]);
  });

  test('splats always have the same number of points, so one can grow into another', () => {
    expect(corners(splat([5, 5], 0))).toBe(corners(splat([90, 20], 700)));
  });
});
