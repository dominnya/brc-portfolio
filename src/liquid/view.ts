import { drawView, fitEngine } from '~/liquid/passes';
import { patch } from '~/utils/patch';

import type { View, ViewOptions, World } from '~/liquid/types';

export function createView(mark: HTMLCanvasElement, options: ViewOptions): View {
  return {
    mark,
    marble: options.marble,
    empty: options.empty ?? false,
    zoom: options.zoom ?? 1,
    seed: options.seed ?? 0,
    turn: options.turn ?? 0,
    floor: options.floor ?? false,
    still: options.still ?? false,
    width: mark.clientWidth,
    height: mark.clientHeight,
    box: null,
    engine: null,
    near: false,
    held: false,
    seen: false,
    stale: true,
    field: null,
  };
}

/** Still windows are tiny and never change: each is painted once and copied over. */
export function stamp(world: World, view: View): void {
  const engine = world.engines[0]!;

  fitEngine(engine, view, world.governor.level);
  drawView(world, engine, view, true);
  patch(view.mark, { width: engine.canvas.width, height: engine.canvas.height });
  view.mark.getContext('2d')?.drawImage(engine.canvas, 0, 0);
}
