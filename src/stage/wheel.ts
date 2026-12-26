/** What the wheel did lately. */
export interface Roll {
  /** How far it went since the last turn, in CSS px. */
  readonly sum: number;
  /** The size and the time of the last event, in CSS px and ms. */
  readonly last: number;
  readonly at: number;
  readonly turnedAt: number;
  /** This stream of events has turned a slide already. */
  readonly spent: boolean;
}

export const RESTING: Roll = { sum: 0, last: 0, at: -Infinity, turnedAt: -Infinity, spent: false };

/** Rolling this far turns the slide, in CSS px. One notch of a mouse is about 100. */
const ENOUGH = 30;

/** How long a turn takes, and the silence that ends a stream of events, in ms. */
const TRAVEL = 700;
const SILENCE = 250;

export const isTurning = ({ turnedAt }: Roll, at: number): boolean => at - turnedAt < TRAVEL;

/**
 * Takes in one wheel event. A trackpad keeps sending weaker and weaker ones long after the hand is gone, so once a stream
 * has turned a slide, only an event as strong as the one before it counts: another notch, or another swipe.
 */
export function roll(before: Roll, delta: number, at: number): Roll {
  const last = Math.abs(delta);
  const silent = at - before.at > SILENCE;
  const spent = before.spent && !silent;

  const ignored = isTurning(before, at) || (spent && last < Math.max(before.last, ENOUGH));
  const goesOn = !silent && Math.sign(delta) === Math.sign(before.sum);

  const sum = ignored ? 0 : delta + (goesOn ? before.sum : 0);
  const turns = Math.abs(sum) >= ENOUGH;

  return { sum, last, at, turnedAt: turns ? at : before.turnedAt, spent: spent || turns };
}
