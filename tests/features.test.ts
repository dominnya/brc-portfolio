import { describe, expect, test } from 'bun:test';

import { REPOSITORIES } from '~/content/repositories';
import { insetFace } from '~/features/jobs/sprays/blocks';
import { flightView, headingAt, positionAt } from '~/features/phone/flight/flight-view';
import { ROUTE } from '~/features/phone/flight/map-data';
import { legProgress } from '~/features/phone/flight/progress';
import { builtWith, isDeadEnd, TECHS } from '~/features/stack/techs';
import { splat } from '~/utils/splat';

const corners = (shape: string): number => shape.split(',').length;

describe('stack', () => {
  test('every target leads to a project, and stands outside the circle', () => {
    TECHS.forEach(({ uses, spot }) => {
      expect(uses).toBeGreaterThan(0);
      expect(Math.hypot(spot[0] - 50, spot[1] - 50)).toBeGreaterThan(50);
    });

    expect(TECHS.find(({ name }) => name === 'React')?.uses).toBe(4);
  });

  test('a dot that would leave no project is a dead end, and one that is on never is', () => {
    expect(isDeadEnd(['Rust'], 'C')).toBe(true);
    expect(isDeadEnd(['Rust'], 'Rust')).toBe(false);
    expect(isDeadEnd(['Vue'], 'Go')).toBe(false);
    expect(TECHS.filter(({ name }) => isDeadEnd([], name))).toEqual([]);
  });

  test('a combo finds the projects built with all of it', () => {
    const names = builtWith(['Fastify', 'discord.js']).map(({ name }) => name);

    expect(names).toEqual(['Storona', 'Civ6ranked', 'nikita-2016']);
  });
});

const PIECES = REPOSITORIES.flatMap(({ repo }) => [1, 2].map(number => `src/assets/pieces/${repo}-${number}.svg`));

test('every project has at least two square graffiti', async () => {
  const starts = await Promise.all(PIECES.map(file => Bun.file(file).slice(0, 80).text()));

  expect(starts.every(start => start.includes('viewBox="0 0 800 800"'))).toBe(true);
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
