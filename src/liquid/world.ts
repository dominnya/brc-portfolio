import { drawFrame } from '~/liquid/frame';
import { NEW_GOVERNOR } from '~/liquid/governor';
import { RESTING_POINTER } from '~/liquid/pointer';
import { DEFAULT_OUTFIT } from '~/theme/outfits';

import type { World } from '~/liquid/types';

/** The state of a liquid that has not started yet. */
export function createWorld(onHold: () => void): World {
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
}
