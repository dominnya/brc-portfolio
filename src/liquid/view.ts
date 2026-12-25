import { paintsOf } from '~/liquid/palette';
import { drawView, fitEngine, uploadWord } from '~/liquid/passes';
import { measure } from '~/liquid/pool';
import { redraw } from '~/liquid/schedule';
import { mix, smootherstep } from '~/utils/math';
import { patch } from '~/utils/patch';

import type { View, ViewOptions, World } from '~/liquid/types';

export function createView(mark: HTMLCanvasElement, options: ViewOptions): View {
  return {
    mark,
    marble: options.marble,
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
    previous: null,
    mix: 1,
    paints: null,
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

/** The shape on screen right now, which may be halfway between two words. */
function currentShape({ field, previous, mix: share }: View): Float32Array | null {
  if (!field || share >= 1 || previous?.length !== field.data.length) return field?.data ?? null;
  const eased = smootherstep(share);
  return field.data.map((value, index) => mix(previous[index]!, value, eased));
}

/** Melts a window's word into the next one. `swap` changes the text, the marble flows on. */
export function morph(world: World, view: View, turn: number, swap: () => void): void {
  patch(view, { previous: currentShape(view), paints: view.paints ?? paintsOf(world, view).slice(), turn });
  swap();
  measure(patch(view, { stale: true }));
  patch(view, { mix: 0 });
  if (view.engine) uploadWord(view.engine, view);
  redraw(world);
}
