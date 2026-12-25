/**
 * How far neighbouring paint may be pushed together: 0 is not at all, higher squeezes harder.
 * Without a limit a quick stroke packs the bands into lines thinner than a pixel.
 */
export const SQUEEZE = 0.5;

/** How fast the paint drifts, in every outfit: 1 is twice this, 0 is still. */
export const SPEED = 0.5;

/** Seconds one word takes to melt into the next. */
export const MELT = 1.1;

/** CSS px per cell of the fluid field, and of the smoothed marble. */
export const FLOW_CELL = 12;
export const FINE_CELL = 2.5;

/** What the governor can fall back to. */
export const LEVELS = [
  { dpr: 1.5, cell: 4 },
  { dpr: 1, cell: 5 },
  { dpr: 0.75, cell: 6 },
  { dpr: 0.5, cell: 8 },
] as const;

/** Where a machine without a GPU starts. The governor can still go lower. */
export const SOFTWARE_LEVEL = 2;

/** Most WebGL canvases alive at once. */
export const POOL_SIZE = 6;
