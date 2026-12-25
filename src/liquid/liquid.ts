/*
 * Liquid marble, in WebGL2, for every <LiquidCanvas> on the page.
 *
 * How it stays cheap:
 * - The <canvas> in the markup is only a marker. A small pool of real WebGL canvases is moved into whichever windows
 *   are near the screen. They are shown directly: copying one canvas into another is very slow in Firefox and without a GPU.
 * - The marble is computed on a coarse grid and smoothed onto a finer one. Only the paint edges are worked out per pixel.
 * - Without a GPU, only the part of a window that is on screen gets painted.
 * - Drawing is paced, stops when no window is on screen, and a governor lowers the resolution when it can't keep up.
 *
 * It drifts, and the pointer drags it through a small fluid field, so it slides on and then oozes back. Everything is
 * measured inside the window, so scrolling carries the paint along without pushing it. Lettering next to a mark
 * ([data-lettering]) becomes a distance field, and the marble wraps contour lines around it.
 *
 * Without WebGL2 nothing here runs and the CSS background of the window shows instead.
 */
import { POOL_SIZE, SOFTWARE_LEVEL } from '~/liquid/constants';
import { drawFrame } from '~/liquid/frame';
import { NEW_GOVERNOR } from '~/liquid/governor';
import { createObservers } from '~/liquid/observers';
import { followPointer, RESTING_POINTER } from '~/liquid/pointer';
import { buildEngine, lend, refit, release, serve } from '~/liquid/pool';
import { redraw } from '~/liquid/schedule';
import { createView, morph, stamp } from '~/liquid/view';
import { DEFAULT_OUTFIT } from '~/theme/outfits';
import { debounce } from '~/utils/debounce';
import { media } from '~/utils/media';
import { patch } from '~/utils/patch';
import { painted } from '~/utils/time';

import type { Observers } from '~/liquid/observers';
import type { View, ViewOptions, World } from '~/liquid/types';
import type { OutfitName } from '~/theme/outfits';

type Mark = HTMLCanvasElement;

export interface Liquid {
  /** Runs the liquid in the browser. Returns what stops it. */
  readonly start: (outfit: OutfitName) => () => void;
  /** Makes a window out of a <canvas>. Returns what takes it away again. */
  readonly add: (mark: Mark, options: ViewOptions) => () => void;
  readonly wear: (outfit: OutfitName) => void;
  readonly freeze: (on: boolean) => void;
  readonly isSoftware: () => boolean;
  /** Gives these windows their canvases before they come near, and lets them keep them until `settle`. */
  readonly prepare: (marks: readonly Mark[]) => Promise<void>;
  readonly settle: () => void;
  readonly morph: (mark: Mark, turn: number, swap: () => void) => void;
}

const createWorld = (onHold: () => void): World => {
  const world: World = {
    tick: now => drawFrame(world, now),
    onHold,
    outfit: DEFAULT_OUTFIT,
    software: false,
    frozen: false,
    views: [],
    engines: [],
    building: null,
    pointer: RESTING_POINTER,
    governor: NEW_GOVERNOR,
    time: 20,
    movedAt: -1e9,
    touchedAt: 0,
    drawnAt: 0,
    frame: 0,
    dirty: true,
  };
  return world;
};

/** Measures all lettering again. Before its font arrives it has the wrong shape. */
async function remeasure(world: World): Promise<void> {
  await document.fonts.ready;
  world.views.forEach(view => patch(view, { stale: true }));
  refitAll(world);
}

const refitAll = (world: World): void => world.views.filter(view => view.engine).forEach(view => refit(world, view));

/** Everything on the page that the liquid reacts to. */
function listen(world: World, signal: AbortSignal): void {
  const touch = (): void => void patch(world, { touchedAt: performance.now() });
  const follow = (event: PointerEvent): void =>
    void patch(world, { pointer: followPointer(world.pointer, event, performance.now()) });
  const passive = { passive: true, signal };
  addEventListener('pointermove', follow, passive);
  ['pointermove', 'scroll', 'keydown', 'touchstart'].forEach(type => addEventListener(type, touch, passive));
  addEventListener(
    'resize',
    debounce(() => refitAll(world), 150),
    { signal }
  );
  media.still.addEventListener('change', () => redraw(world), { signal });
}

/** Lets the page paint, then joins as soon as the shaders are ready. */
async function begin(world: World, signal: AbortSignal): Promise<Observers> {
  await painted();
  await buildEngine(world);
  if (world.software) patch(world, { governor: { ...world.governor, level: SOFTWARE_LEVEL } });
  listen(world, signal);
  void remeasure(world);
  document.documentElement.classList.add('has-liquid');
  return createObservers(world);
}

/** Puts a window on the page. Returns what takes it away again. */
function open(world: World, observers: Observers, view: View): () => void {
  patch(world, { views: [...world.views, view] });
  observers.watch(view);
  return () => {
    observers.unwatch(view);
    release(view);
    patch(world, { views: world.views.filter(other => other !== view) });
  };
}

/** Lends a window its canvas, building engines until there is one or the pool is full. */
async function hold(world: World, view: View, tries = POOL_SIZE): Promise<void> {
  if (view.engine || !tries) return;
  lend(world, view);
  await world.building;
  await hold(world, view, tries - 1);
}

/** What the page can change while the liquid runs. */
const controls = (
  world: World,
  viewOf: (mark: Mark) => View | undefined
): Omit<Liquid, 'start' | 'add' | 'prepare'> => ({
  wear: outfit => {
    patch(world, { outfit });
    world.views.forEach(view => patch(view, { paints: null }));
    redraw(world);
  },
  freeze: on => {
    patch(world, on ? { frozen: true } : { frozen: false, drawnAt: 0, governor: { ...world.governor, off: true } });
    redraw(world);
  },
  isSoftware: () => world.software,
  settle: () => {
    world.views.forEach(view => patch(view, { held: false }));
    world.views.filter(view => !view.near).forEach(release);
    serve(world);
  },
  morph: (mark, turn, swap) => {
    const view = viewOf(mark);
    return view ? morph(world, view, turn, swap) : swap();
  },
});

/** The liquid. Nothing in it touches the page before `start`. */
export function createLiquid(onHold: () => void): Liquid {
  const world = createWorld(onHold);
  const { promise: started, resolve } = Promise.withResolvers<Observers | null>();
  const viewOf = (mark: Mark): View | undefined => world.views.find(view => view.mark === mark);

  const start = (outfit: OutfitName): (() => void) => {
    const stop = new AbortController();
    patch(world, { outfit });
    begin(world, stop.signal).then(resolve, (error: Error) => {
      console.warn('Liquid is off:', error.message);
      resolve(null);
    });
    return () => {
      stop.abort();
      cancelAnimationFrame(world.frame);
      void started.then(observers => observers?.disconnect());
    };
  };

  const add = (mark: Mark, options: ViewOptions): (() => void) => {
    const opened = started.then(observers => {
      if (!observers || !mark.isConnected) return undefined;
      const view = createView(mark, options);
      return view.still ? stamp(world, view) : open(world, observers, view);
    });
    return () => void opened.then(close => close?.());
  };

  const prepare = async (marks: readonly Mark[]): Promise<void> => {
    if (!(await started)) return;
    await painted(); // whatever is on screen goes first
    await marks
      .flatMap(mark => viewOf(mark) ?? [])
      .reduce((queue, view) => queue.then(() => hold(world, patch(view, { held: true }))), Promise.resolve());
  };

  return { start, add, prepare, ...controls(world, viewOf) };
}
