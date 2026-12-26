import { approach, mix, range } from '~/utils/math';
import { patch } from '~/utils/patch';

import type { LivePiece, Moment } from '~/features/jobs/sprays/live-piece';
import type { EchoShape } from '~/features/jobs/sprays/shapes';
import type { Point } from '~/utils/math';

interface Echo {
  /** Where the rings come from. */
  readonly centre: Point;
  /** How far the first ring is out, and how much faster than usual it moves. */
  readonly phase: number;
  readonly rush: number;
}

/** A ring, one unit big. */
const RING: readonly Point[] = [
  [-1, -0.5],
  [-0.5, -1],
  [0.5, -1],
  [1, -0.5],
  [1, 0.5],
  [0.5, 1],
  [-0.5, 1],
  [-1, 0.5],
];

const newSheet = (): CanvasRenderingContext2D => document.createElement('canvas').getContext('2d')!;

/** Lays a whole drawing over another, pixel for pixel. */
const overlay = (
  context: CanvasRenderingContext2D,
  sheet: CanvasRenderingContext2D,
  how: GlobalCompositeOperation
): void => {
  context.save();
  context.resetTransform();
  patch(context, { globalCompositeOperation: how });
  context.drawImage(sheet.canvas, 0, 0);
  context.restore();
};

/** Rings out to the farthest corner, no further. They come in pairs, or the colours swap. */
function traceRings({ size: [width, height], pitch }: EchoShape, { centre, phase }: Echo): Path2D {
  const [across, down] = [Math.max(centre[0], width - centre[0]), Math.max(centre[1], height - centre[1])];
  const farthest = Math.max(across, down, (across + down) / 1.5) + pitch;
  const rings = new Path2D();

  range(Math.ceil((farthest - phase) / pitch) + 1)
    .flatMap(index => [phase + (index - 1) * pitch, phase + (index - 0.5) * pitch])
    .filter(radius => radius > 0)
    .forEach(radius => {
      const corners = RING.map(([right, below]): Point => [centre[0] + right * radius, centre[1] + below * radius]);

      corners.forEach((corner, index) => (index ? rings.lineTo(...corner) : rings.moveTo(...corner)));
      rings.closePath();
    });

  return rings;
}

/** The rings follow the pointer. Left alone, they wander. */
function advance({ centre: home, pitch }: EchoShape, { time, seconds, age, hand }: Moment, echo: Echo): Echo {
  const goal: Point = hand.over
    ? [hand.across, hand.down]
    : [home[0] + 60 * Math.sin(time * 0.31), home[1] + 40 * Math.sin(time * 0.43)];

  const pull = approach(5, seconds);
  const centre: Point = [mix(echo.centre[0], goal[0], pull), mix(echo.centre[1], goal[1], pull)];
  const speed = Math.hypot(centre[0] - echo.centre[0], centre[1] - echo.centre[1]) / seconds;
  const rush = mix(echo.rush, Math.min(90, speed * 0.12) + 260 * Math.max(0, 1 - age / 1.2), approach(6, seconds));

  return { centre, rush, phase: (echo.phase + (16 + rush) * seconds) % pitch };
}

/** DanBot: rings that flip colour inside the letters. */
export function createEcho(shape: EchoShape): LivePiece<Echo> {
  const [paper, ink, inside, light] = shape.colours;
  const [width, height] = shape.size;
  const [base, letters] = [new Path2D(shape.base), new Path2D(shape.letters)];

  // The two shapes as stencils: laying one over a drawing is much cheaper than clipping to its outline.
  const [wall, word, inner] = [newSheet(), newSheet(), newSheet()];

  const cutStencils = (context: CanvasRenderingContext2D): void => {
    const size = { width: context.canvas.width, height: context.canvas.height };

    if (inner.canvas.width === size.width && inner.canvas.height === size.height) return;

    [wall, word, inner].forEach(sheet => {
      patch(sheet.canvas, size);
      sheet.setTransform(context.getTransform());
    });

    wall.fill(base);
    word.fill(letters);
  };

  const paintRings = (context: CanvasRenderingContext2D, rings: Path2D, back: string, front: string): void => {
    patch(context, { fillStyle: back });
    context.fillRect(0, 0, width, height);
    patch(context, { fillStyle: front });
    context.fill(rings, 'evenodd');
  };

  return {
    start: { centre: shape.centre, phase: 0, rush: 0 },
    draw: (context, moment, echo) => {
      cutStencils(context);

      const next = advance(shape, moment, echo);
      const rings = traceRings(shape, next);

      // The same rings twice: in the word's colours, cut to the letters, on top of the wall's.
      paintRings(inner, rings, inside, light);
      paintRings(context, rings, paper, ink);

      overlay(inner, word, 'destination-in');
      overlay(context, inner, 'source-over');
      overlay(context, wall, 'destination-in');

      return next;
    },
  };
}
