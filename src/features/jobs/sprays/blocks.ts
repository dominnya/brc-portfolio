import { approach, clamp, mix } from '~/utils/math';
import { patch } from '~/utils/patch';

import type { LivePiece, Moment } from '~/features/jobs/sprays/live-piece';
import type { BlocksShape } from '~/features/jobs/sprays/shapes';
import type { Point } from '~/utils/math';

interface Block {
  readonly column: number;
  readonly row: number;
  readonly depth: number;
  readonly tones: BlocksShape['tones'][number];
  readonly dashed: boolean;
  readonly loose: boolean;
  readonly index: number;
  /** When it comes out of the wall, in seconds. */
  readonly born: number;
}

/** A block on screen: its silhouette, the faces on it, and a dash on some fronts. */
interface Drawn {
  readonly hull: readonly Point[];
  readonly faces: readonly { readonly corners: readonly Point[]; readonly tone: string }[];
  readonly dash: readonly Point[] | null;
}

type Project = (across: number, down: number, depth: number) => Point;

/** The wall behind the blocks, in cells. */
const WALL = -0.6;

/** The gap between a block's outline and its faces. */
const INSET = 1.7;

/** How far a dash sits from the edges of its front. */
const DASH = [
  [0.2, 0.2],
  [0.8, 0.2],
  [0.8, 0.34],
  [0.2, 0.34],
] as const;

const toBlocks = ({ cells, tones }: BlocksShape): readonly Block[] =>
  cells.map(([column, row, depth, tone, dashed, loose], index) => ({
    column,
    row,
    depth,
    tones: tones[tone]!,
    dashed: Boolean(dashed),
    loose: Boolean(loose),
    index,
    born: 0.25 + (column + 4) * 0.035 + ((index * 0.618) % 1) * 0.3,
  }));

/** Out of the wall is up and to the left. Then the whole thing is seen a little from the side. */
const projection =
  ({ cell, wide, origin }: BlocksShape): Project =>
  (across, down, depth) => {
    const left = (across - 0.42 * depth) * cell;
    const top = (down - 0.36 * depth) * cell - 150;

    return [left * (1 - (left / wide) * 0.1) - origin[0], top * (1.16 - (0.3 * left) / wide) - left * 0.1 - origin[1]];
  };

/** A four-sided face, moved in by `margin` on every side. */
export function insetFace(corners: readonly Point[], margin: number): readonly Point[] {
  return corners.map((corner, index) => {
    const [before, after] = [corners[(index + 3) % 4]!, corners[(index + 1) % 4]!];
    const back: Point = [before[0] - corner[0], before[1] - corner[1]];
    const ahead: Point = [after[0] - corner[0], after[1] - corner[1]];

    const [backLength, aheadLength] = [Math.hypot(...back) || 1, Math.hypot(...ahead) || 1];
    const sine = Math.abs(back[0] * ahead[1] - back[1] * ahead[0]) / (backLength * aheadLength);
    const reach = Math.min(margin / Math.max(0.35, sine), backLength / 2, aheadLength / 2);

    const shift = (axis: 0 | 1): number => corner[axis] + (back[axis] / backLength + ahead[axis] / aheadLength) * reach;

    return [shift(0), shift(1)];
  });
}

/** Loose blocks drift, the others breathe in and out of the wall. */
const sway = (
  { column, row, depth, loose, index }: Block,
  time: number
): readonly [column: number, row: number, depth: number] =>
  loose
    ? [column + 0.1 * Math.sin(time * 0.8 + index), row + 0.14 * Math.cos(time * 0.9 + index * 2), depth]
    : [column, row, depth + 0.3 * Math.sin(time * 1.1 - column * 0.55 - row * 0.35)];

/** Overshoots a little on the way out. */
const popOut = (growth: number): number => (growth === 1 ? 1 : 1 + 2.2 * (growth - 1) ** 3 + 1.2 * (growth - 1) ** 2);

function build(block: Block, project: Project, { time, age }: Moment, push: number): Drawn | null {
  const growth = clamp((age - block.born) / 0.55);

  if (!growth) return null;

  const [left, top, depth] = sway(block, time);
  const front = WALL + (depth + push - WALL) * popOut(growth);
  const corner = (across: 0 | 1, down: 0 | 1, at: number): Point => project(left + across, top + down, at);

  const face = [corner(0, 0, front), corner(1, 0, front), corner(1, 1, front), corner(0, 1, front)] as const;
  const back = [corner(1, 0, WALL), corner(1, 1, WALL), corner(0, 1, WALL)] as const;

  const onFace = ([across, down]: Point): Point => {
    const along = (axis: 0 | 1): number =>
      face[0][axis] + (face[1][axis] - face[0][axis]) * across + (face[3][axis] - face[0][axis]) * down;

    return [along(0), along(1)];
  };

  return {
    hull: [face[0], face[1], ...back, face[3]],
    faces: [
      { corners: insetFace([face[1], back[0], back[1], face[2]], INSET), tone: block.tones[1] },
      { corners: insetFace([face[3], face[2], back[1], back[2]], INSET), tone: block.tones[2] },
      { corners: insetFace(face, INSET), tone: block.tones[0] },
    ],
    dash: block.dashed ? DASH.map(onFace) : null,
  };
}

const trace = (context: CanvasRenderingContext2D, corners: readonly Point[]): void => {
  corners.forEach((corner, index) => (index ? context.lineTo(...corner) : context.moveTo(...corner)));
  context.closePath();
};

const fillShape = (context: CanvasRenderingContext2D, corners: readonly Point[], fillStyle: string): void => {
  patch(context, { fillStyle });
  context.beginPath();
  trace(context, corners);
  context.fill();
};

/** One thick outline around everything, then each block: an inked shape with three smaller faces on it. */
function paintBlocks(context: CanvasRenderingContext2D, drawn: readonly Drawn[], ink: string): void {
  patch(context, { lineJoin: 'miter', miterLimit: 3, strokeStyle: ink, lineWidth: 18 });
  context.beginPath();
  drawn.forEach(({ hull }) => trace(context, hull));
  context.stroke();

  patch(context, { lineWidth: 5 });

  drawn.forEach(({ hull, faces, dash }) => {
    fillShape(context, hull, ink);
    context.stroke();
    faces.forEach(({ corners, tone }) => fillShape(context, corners, tone));

    if (dash) fillShape(context, dash, ink);
  });
}

/** School 21: blocks pushed out of the wall. The pointer pushes them further. Its state is how far each one is pushed. */
export function createBlocks(shape: BlocksShape): LivePiece<readonly number[]> {
  const blocks = toBlocks(shape);
  const project = projection(shape);

  const pushOn = (block: Block, { time, seconds, hand }: Moment, push: number): number => {
    const [left, top, depth] = sway(block, time);
    const [across, down] = project(left + 0.5, top + 0.5, depth);
    const goal = 3.2 * Math.exp(-((across - hand.across) ** 2 + (down - hand.down) ** 2) / 42_000);

    return mix(push, goal, approach(goal > push ? 13 : 2.6, seconds));
  };

  return {
    start: blocks.map(() => 0),
    draw: (context, moment, pushes) => {
      const next = blocks.map((block, index) => pushOn(block, moment, pushes[index]!));
      const drawn = blocks.flatMap((block, index) => build(block, project, moment, next[index]!) ?? []);

      paintBlocks(context, drawn, shape.ink);

      return next;
    },
  };
}
