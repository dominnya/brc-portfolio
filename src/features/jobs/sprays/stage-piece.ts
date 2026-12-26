import { everyFrame } from '~/utils/dom';
import { patch } from '~/utils/patch';

import type { LivePiece, Moment } from '~/features/jobs/sprays/live-piece';
import type { Point } from '~/utils/math';

interface Performance<State> {
  readonly canvas: HTMLCanvasElement;
  readonly piece: LivePiece<State>;
  readonly size: Point;
  /** How far it reaches out of its box on every side, as a share of the box. */
  readonly bleed: number;
  /** How old the piece is when it starts, in seconds. */
  readonly age: number;
  readonly isSoftware: () => boolean;
}

/** Calls `step` with the seconds since the last time, up to 150 times a second, or 75 without a GPU. */
function keepTime(isSoftware: () => boolean, step: (seconds: number) => void): () => void {
  const last = { at: 0 };

  return everyFrame(now => {
    if (last.at && now - last.at < (isSoftware() ? 13 : 6.5)) return;

    const seconds = last.at ? Math.min(0.05, (now - last.at) / 1000) : 0.016;

    patch(last, { at: now });
    step(seconds);
  });
}

/** Runs a piece on a canvas. `play` sets it moving and returns what holds it still. */
export function stagePiece<State>({ canvas, piece, size, bleed, age, isSoftware }: Performance<State>): {
  readonly play: () => () => void;
} {
  const context = canvas.getContext('2d')!;
  const show = { state: piece.start, time: 0, age, pointer: [-1e4, -1e4] as Point };

  const handOver = (box: DOMRect, scale: number): Moment['hand'] => {
    const [across, down] = [(show.pointer[0] - box.left) / scale, (show.pointer[1] - box.top) / scale];

    return { across, down, over: across > 0 && down > 0 && across < size[0] && down < size[1] };
  };

  const draw = (seconds: number): void => {
    const box = canvas.parentElement!.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, isSoftware() ? 1 : 2);
    const whole = 1 + 2 * bleed;
    const [width, height] = [Math.round(box.width * whole * dpr), Math.round(box.height * whole * dpr)];
    const scale = box.width / size[0];

    if (canvas.width !== width || canvas.height !== height) patch(canvas, { width, height });

    context.resetTransform();
    context.clearRect(0, 0, width, height);
    context.setTransform(scale * dpr, 0, 0, scale * dpr, box.width * bleed * dpr, box.height * bleed * dpr);

    patch(show, { time: show.time + seconds, age: show.age + seconds });

    patch(show, {
      state: piece.draw(context, { time: show.time, seconds, age: show.age, hand: handOver(box, scale) }, show.state),
    });
  };

  const follow = (event: PointerEvent): void => {
    patch(show, { pointer: [event.clientX, event.clientY] });
  };

  const play = (): (() => void) => {
    const stop = new AbortController();
    const rest = keepTime(isSoftware, draw);

    addEventListener('pointermove', follow, { passive: true, signal: stop.signal });

    return () => {
      stop.abort();
      rest();
    };
  };

  return { play };
}
