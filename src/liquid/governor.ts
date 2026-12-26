import { LEVELS } from '~/liquid/constants';

/** Watches the pace. Too slow: fewer pixels. Still too slow: the paint holds still. */
export interface Governor {
  /** An index into LEVELS. */
  readonly level: number;
  /** Without a GPU: this machine can drift at full pace. */
  readonly quick: boolean;
  readonly gaveUp: boolean;
  readonly off: boolean;
  /** The latest gaps between frames, in ms, and how many frames to ignore first. */
  readonly gaps: readonly number[];
  readonly skip: number;
  /** The pace before the last step down, or 0. */
  readonly before: number;
}

export interface Sample {
  readonly gap: number;
  readonly busy: boolean;
  readonly software: boolean;
}

export const NEW_GOVERNOR: Governor = {
  level: 0,
  quick: true,
  gaveUp: false,
  off: false,
  gaps: [],
  skip: 0,
  before: 0,
};

const WINDOW = 24;

const isQuick = (governor: Governor, pace: number, busy: boolean): boolean =>
  pace <= 21 && (governor.quick || (busy && pace < 18));

/** Decides what a full window of samples means. */
function rule(governor: Governor, pace: number, software: boolean): Governor {
  if (pace < (software ? 40 : 22)) return { ...governor, before: 0 };

  // Fewer pixels changed nothing and the pace is steady: the browser itself is capped, not us.
  const capped = governor.before > 0 && pace > governor.before * 0.92 && pace < 36 && !software;

  if (capped) return { ...governor, off: true, level: 0 };

  if (governor.level < LEVELS.length - 1) return { ...governor, before: pace, level: governor.level + 1, skip: 8 };

  return pace > 42 ? { ...governor, gaveUp: true } : governor;
}

/** Takes in one frame and answers with the governor for the next. */
export function govern(governor: Governor, { gap, busy, software }: Sample): Governor {
  if (governor.off || gap > 400) return governor;

  if (governor.skip > 0) return { ...governor, skip: governor.skip - 1 };

  const gaps = [...governor.gaps, gap];

  if (gaps.length < WINDOW) return { ...governor, gaps };

  const pace = gaps.toSorted((first, second) => first - second)[WINDOW / 2]!;

  return rule({ ...governor, gaps: [], quick: isQuick(governor, pace, busy) }, pace, software);
}
