import danbotPicture from '~/assets/sprays/danbot-echo.svg';
import gratioPicture from '~/assets/sprays/gratio-slab.svg';
import school21Picture from '~/assets/sprays/school21-blocks.svg';
import shapes from '~/features/jobs/sprays/shapes.json';

import type { Point } from '~/utils/math';

interface Piece {
  readonly size: Point;
}

/** Letters cut out of a slab. The page's liquid runs inside them. */
export interface SlabShape extends Piece {
  readonly letters: string;
  readonly shine: string;
}

/** Blocks pushed out of the wall. */
export interface BlocksShape extends Piece {
  readonly origin: Point;
  readonly cell: number;
  readonly wide: number;
  readonly ink: string;
  /** Front, side and bottom colours. */
  readonly tones: readonly (readonly [front: string, side: string, bottom: string])[];
  readonly cells: readonly (readonly [
    column: number,
    row: number,
    depth: number,
    tone: number,
    dashed: 0 | 1,
    loose: 0 | 1,
  ])[];
}

/** Rings that flip colour inside the letters. */
export interface EchoShape extends Piece {
  readonly base: string;
  readonly letters: string;
  readonly centre: Point;
  readonly pitch: number;
  readonly colours: readonly [paper: string, ink: string, inside: string, light: string];
}

/** The outlines the live pieces need. Drawn by tools/sprays/live.py, so change them there. */
export const SHAPES = shapes as unknown as {
  readonly gratio: SlabShape;
  readonly school21: BlocksShape;
  readonly danbot: EchoShape;
};

export type SprayName = keyof typeof SHAPES;

/** The same pieces as plain pictures, so they are there without any of this. */
export const PICTURES: Record<SprayName, string> = {
  gratio: gratioPicture,
  school21: school21Picture,
  danbot: danbotPicture,
};
