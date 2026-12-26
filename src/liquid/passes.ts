import { FINE_CELL, FLOW_CELL, LEVELS } from '~/liquid/constants';
import { resizeTarget, runPass } from '~/liquid/gl';
import { paintsOf, paletteOf } from '~/liquid/palette';
import { patch } from '~/utils/patch';

import type { Pointer } from '~/liquid/pointer';
import type { Engine, Target, View, World } from '~/liquid/types';

/** How far off screen a window is still painted without a GPU, in CSS px. It covers a scroll that is under way. */
const MARGIN = 240;

/** Uploads the lettering of a window. */
export function uploadWord({ gl, words, full }: Engine, { field }: View): void {
  if (!field) return;

  const { width, height, data } = field;

  gl.bindTexture(gl.TEXTURE_2D, words);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, full ? gl.R32F : gl.R16F, width, height, 0, gl.RED, gl.FLOAT, data);
}

/** Fits an engine to a window at one of the governor's levels, and stills its paint. */
export function fitEngine(engine: Engine, view: View, level: number): void {
  const { gl, canvas, full, grid, fine, sides } = engine;
  const { dpr, cell } = LEVELS[level]!;

  const inPixels = (scale: number, least: number, round: (size: number) => number) =>
    [Math.max(least, round(view.width * scale)), Math.max(least, round(view.height * scale))] as const;

  const [width, height] = inPixels(Math.min(devicePixelRatio || 1, dpr), 1, Math.round);

  if (canvas.width !== width || canvas.height !== height) patch(canvas, { width, height });

  patch(engine, { dpr: width / view.width });

  resizeTarget(gl, grid, inPixels(1 / cell, 4, Math.ceil), full);
  resizeTarget(gl, fine, inPixels(1 / FINE_CELL, 4, Math.ceil), full);

  sides.forEach(side => {
    resizeTarget(gl, side, inPixels(1 / FLOW_CELL, 8, Math.round), full);

    gl.bindFramebuffer(gl.FRAMEBUFFER, side.buffer);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
  });

  uploadWord(engine, view);
}

const sizeOf = ({ width, height }: Target): readonly [number, number] => [width, height];

/** Moves the paint of a window on by one step, with the pointer's stroke in it. */
export function stepFlow(engine: Engine, view: View, pointer: Pointer, seconds: number): void {
  const [from, to] = engine.sides;
  const { left, top } = view.box!;

  const [speedX, speedY] = pointer.speed;

  const speed = Math.hypot(speedX, speedY);
  const drag = 1.15 / (1 + speed / 2400);

  runPass(engine.gl, {
    program: engine.programs.flow,
    target: to,
    textures: { uPrev: from.texture },
    uniforms: {
      uGrid: sizeOf(to),
      uSize: [view.width, view.height],
      uFrom: [pointer.before[0] - left, pointer.before[1] - top],
      uTo: [pointer.at[0] - left, pointer.at[1] - top],
      uVel: [speedX * drag, speedY * drag],
      uGrip: Math.min(1, speed / 90),
      uDt: seconds,
    },
  });

  patch(engine, { sides: [to, from] });
}

/** Limits painting to the part of a window that is on screen. A bigger jump meets the darkest colour for a frame. */
function cutToScreen({ gl, canvas, dpr }: Engine, { width, height, box }: View, paints: Float32Array): void {
  const { left, top } = box!;
  const startX = Math.max(0, -left - MARGIN);
  const startY = Math.max(0, -top - MARGIN);
  const endX = Math.min(width, innerWidth - left + MARGIN);
  const endY = Math.min(height, innerHeight - top + MARGIN);

  const long = (size: number): number => Math.max(0, Math.ceil(size * dpr));

  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.clearColor(paints[0]!, paints[1]!, paints[2]!, 1);
  gl.clear(gl.COLOR_BUFFER_BIT);

  gl.enable(gl.SCISSOR_TEST);
  gl.scissor(Math.floor(startX * dpr), canvas.height - Math.ceil(endY * dpr), long(endX - startX), long(endY - startY));
}

/** What the shaders of the marble and of the paint both ask for. */
const sharedUniforms = ({ time }: World, { width, height, field }: View) =>
  ({
    uSize: [width, height],
    uTime: time,
    uText: field ? 1 : 0,
    uUnit: field?.unit ?? 1,
  }) as const;

/** Computes the marble on a coarse grid, and smooths it onto a finer one. */
function drawMarble(world: World, engine: Engine, view: View): void {
  const { gl, programs, grid, fine, sides, words } = engine;
  const { scale, warp } = paletteOf(world, view);

  runPass(gl, {
    program: programs.marble,
    target: grid,
    textures: { uSdf: words, uFlow: sides[0].texture },
    uniforms: {
      ...sharedUniforms(world, view),
      uGrid: sizeOf(grid),
      uFlowGrid: sizeOf(sides[0]),
      uZoom: view.zoom,
      uSeed: view.seed,
      uScale: scale,
      uWarp: warp,
    },
  });

  runPass(gl, {
    program: programs.fine,
    target: fine,
    textures: { uMarble: grid.texture },
    uniforms: { uFine: sizeOf(fine), uGrid: sizeOf(grid) },
  });
}

/** Paints a window: the marble first, then its bands per pixel. */
export function drawView(world: World, engine: Engine, view: View, whole: boolean): void {
  const { gl, programs, fine, words } = engine;
  const paints = paintsOf(world, view);

  // Paint that holds still is drawn whole: nothing would come back to fill it in.
  const cut = world.software && view.box && engine.canvas.isConnected && !whole;

  drawMarble(world, engine, view);

  if (cut) cutToScreen(engine, view, paints);

  runPass(gl, {
    program: programs.paint,
    target: null,
    textures: { uSdf: words, uFineGrid: fine.texture },
    uniforms: {
      ...sharedUniforms(world, view),
      uDpr: engine.dpr,
      uBands: paletteOf(world, view).bands,
      uFloor: view.floor ? 1 : 0,
      uPaints: paints,
    },
  });

  if (cut) gl.disable(gl.SCISSOR_TEST);
}
