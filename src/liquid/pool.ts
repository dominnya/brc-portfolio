import { POOL_SIZE } from '~/liquid/constants';
import { createEngine } from '~/liquid/engine';
import { measureLettering } from '~/liquid/lettering';
import { drawView, fitEngine } from '~/liquid/passes';
import { redraw } from '~/liquid/schedule';
import { media } from '~/utils/media';
import { patch } from '~/utils/patch';

import type { Engine, View, World } from '~/liquid/types';

/** How long a lost context gets to recover, in ms. */
const RECOVERY = 300;

export const isPaused = (world: World): boolean => world.frozen || media.still.matches;

const reportOff = (error: Error): void => console.warn('Liquid:', error.message);

const byInterest = (first: View, second: View): number => Number(second.seen) - Number(first.seen);

/** Measures a window's lettering again, if anything about it changed. */
export function measure(view: View): void {
  if (view.stale) patch(view, { stale: false, field: measureLettering(view) ?? view.field });
}

/** Takes a window's canvas away. */
export function release(view: View): void {
  if (!view.engine) return;

  view.engine.canvas.remove();

  patch(view.engine, { view: null });
  patch(view, { engine: null });
}

const watchContext = (world: World, engine: Engine): void => {
  engine.canvas.addEventListener('webglcontextlost', () => {
    const { view } = engine;

    patch(engine, { lost: true });

    if (!view) return;

    release(view);

    setTimeout(() => {
      if (view.near) lend(world, view);

      redraw(world);
    }, RECOVERY);
  });
};

/** Adds one more canvas to the pool, and hands it to whoever waits for one. */
export async function buildEngine(world: World): Promise<void> {
  const engine = await createEngine();

  watchContext(world, engine);
  patch(world, { engines: [...world.engines, engine], building: null, software: world.software || engine.software });

  serve(world);
  redraw(world);
}

/** Hands the free canvases to the windows that wait for one, those on screen first. */
export function serve(world: World): void {
  world.views
    .filter(view => !view.engine && (view.near || view.held))
    .toSorted(byInterest)
    .forEach(view => lend(world, view));
}

/** Puts a canvas into a window, already painted: an empty one never shows. */
export function lend(world: World, view: View): void {
  if (view.engine || !view.width) return;

  const alive = world.engines.filter(engine => !engine.lost);
  const free = alive.find(engine => !engine.view);

  if (!free) {
    // One at a time. The next one is asked for when this one is ready.
    if (alive.length < POOL_SIZE && !world.building) patch(world, { building: buildEngine(world).catch(reportOff) });

    return;
  }

  measure(view);

  patch(free, { view });
  patch(view, { engine: free, box: null });

  fitEngine(free, view, world.governor.level);
  drawView(world, free, view, isPaused(world));
  view.mark.before(free.canvas);
}

/** Catches up with a window that changed size or lettering. */
export function refit(world: World, view: View): void {
  const { clientWidth: width, clientHeight: height } = view.mark;

  if (width !== view.width || height !== view.height) patch(view, { width, height, stale: true });

  if (!view.engine) {
    if (view.near || view.held) lend(world, view);

    return;
  }

  if (!width || !height) {
    release(view);

    return;
  }

  measure(view);
  fitEngine(view.engine, view, world.governor.level);
  redraw(world);
}
