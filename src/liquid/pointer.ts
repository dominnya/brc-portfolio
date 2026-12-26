import { approach, mix } from '~/utils/math';

import type { Point } from '~/utils/math';

/** The hand on the paint. It trails the real pointer, so uneven mouse events come out as one smooth stroke. */
export interface Pointer {
  readonly at: Point;
  readonly before: Point;
  readonly speed: Point;
  /** Where the real pointer is, and when it last moved. */
  readonly goal: Point;
  readonly seenAt: number;
  /** Pulling something along, not stroking the paint. */
  readonly busy: boolean;
}

export const RESTING_POINTER: Pointer = {
  at: [0, 0],
  before: [0, 0],
  speed: [0, 0],
  goal: [0, 0],
  seenAt: -1e9,
  busy: false,
};

/** Milliseconds after which a pointer counts as new. */
const BREAK = 250;

/** Puts the hand where the pointer is, without a stroke. */
export const restPointer = (pointer: Pointer): Pointer => ({
  ...pointer,
  at: pointer.goal,
  before: pointer.goal,
  speed: [0, 0],
});

/** One step of the hand towards the pointer. */
export function movePointer(pointer: Pointer, seconds: number): Pointer {
  const { at: before, goal } = pointer;
  const pull = approach(16, seconds);
  const settle = approach(14, seconds);
  const at: Point = [mix(before[0], goal[0], pull), mix(before[1], goal[1], pull)];

  const speed: Point = [
    mix(pointer.speed[0], (at[0] - before[0]) / seconds, settle),
    mix(pointer.speed[1], (at[1] - before[1]) / seconds, settle),
  ];

  return { ...pointer, at, before, speed };
}

/** Takes in a pointer event. After a break (another window, a new touch) the hand starts there and does not streak across. */
export function followPointer(pointer: Pointer, event: PointerEvent, now: number): Pointer {
  const next: Pointer = {
    ...pointer,
    goal: [event.clientX, event.clientY],
    seenAt: now,
    busy: event.pointerType === 'mouse' && event.buttons > 0,
  };

  return now - pointer.seenAt > BREAK ? restPointer(next) : next;
}
