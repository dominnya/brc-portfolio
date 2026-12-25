import { patch } from '~/utils/patch';

import type { World } from '~/liquid/types';

/** Asks for a frame, unless one is on its way. */
export function wake(world: World): void {
  if (!world.frame) patch(world, { frame: requestAnimationFrame(world.tick) });
}

/** Asks for a frame that draws whatever the pace. */
export function redraw(world: World): void {
  patch(world, { dirty: true });
  wake(world);
}
