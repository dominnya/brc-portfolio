import { SPEED } from '~/liquid/constants';
import { govern } from '~/liquid/governor';
import { PALETTES } from '~/liquid/palette';
import { drawView, fitEngine, stepFlow } from '~/liquid/passes';
import { movePointer, restPointer } from '~/liquid/pointer';
import { isPaused } from '~/liquid/pool';
import { wake } from '~/liquid/schedule';
import { clamp } from '~/utils/math';
import { patch } from '~/utils/patch';

import type { View, World } from '~/liquid/types';

/** Notes where a window is now. True when it slid since the last frame. */
function track(view: View): boolean {
  const box = view.mark.getBoundingClientRect();
  const slid = view.box !== null && Math.abs(box.left - view.box.left) + Math.abs(box.top - view.box.top) > 0.2;

  patch(view, { box });

  return slid;
}

/** The shortest gap between two frames, in ms. Full pace, unless nobody has touched the page for a while or there is no GPU. */
function pace({ software, governor, touchedAt }: World, now: number, busy: boolean): number {
  if (!software) return busy ? 0 : 6.5;

  return busy || (governor.quick && now - touchedAt < 20_000) ? 13 : 30;
}

/** Lets the governor see the gap, and does what it says. */
function regulate(world: World, gap: number, busy: boolean): void {
  const { governor: before, software } = world;
  const governor = govern(before, { gap, busy, software });

  patch(world, { governor });

  if (governor.level !== before.level) {
    world.views.forEach(view => {
      if (view.engine) fitEngine(view.engine, view, governor.level);
    });
  }

  if (!governor.gaveUp || before.gaveUp) return;

  patch(world, { frozen: true });
  world.onHold();
}

/** Moves the liquid's clock and the hand on the paint. */
function advance(world: World, now: number, seconds: number): void {
  const { pointer, movedAt, outfit, time } = world;

  // A window sliding under a resting pointer is not a stroke, and neither is pulling the train.
  const resting = pointer.busy || now - movedAt < 120;

  patch(world, {
    time: time + seconds * SPEED * PALETTES[outfit].speed,
    pointer: resting ? restPointer(pointer) : movePointer(pointer, seconds),
  });
}

/** One frame of every window on screen. With none it stops, until something wakes it. */
export function drawFrame(world: World, now: number): void {
  patch(world, { frame: 0 });

  const live = world.views.filter(view => view.engine && view.seen);
  const paused = isPaused(world);

  if (!live.length) {
    patch(world, { drawnAt: 0 });

    return;
  }

  if (!paused) wake(world);

  if (live.map(track).some(Boolean)) patch(world, { movedAt: now });

  const busy = now - world.pointer.seenAt < 1200;
  const { drawnAt } = world;

  if (!world.dirty && drawnAt && now - drawnAt < pace(world, now, busy)) return;

  const gap = drawnAt ? now - drawnAt : 16;
  const seconds = clamp(gap / 1000, 0.001, 0.05);

  if (drawnAt && !paused) regulate(world, gap, busy);

  patch(world, { drawnAt: now, dirty: false });

  if (!paused) advance(world, now, seconds);

  live.forEach(view => {
    if (!view.engine) return;

    if (!paused) stepFlow(view.engine, view, world.pointer, seconds);

    drawView(world, view.engine, view, isPaused(world));
  });
}
