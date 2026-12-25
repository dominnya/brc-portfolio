import { flush } from 'solid-js';

import { mix } from '~/utils/math';
import { patch } from '~/utils/patch';

interface Pull {
  /** Where the pull began, and where the train was. */
  readonly from: number;
  readonly left: number;
  readonly moved: number;
  /** CSS px per ms, and when it was last measured. */
  readonly speed: number;
  readonly at: number;
}

interface DragOptions {
  readonly hold: (held: boolean) => void;
  /** Lets the train roll on to the car nearest to this place. */
  readonly coast: (place: number) => void;
  readonly signal: AbortSignal;
}

/** Less than this is a click, in CSS px. */
const CLICK = 5;

/** How long the train takes to settle after a pull, in ms. Scroll-snap stays off meanwhile. */
const SETTLE = 700;

/** Swallows the click at the end of a pull. */
const swallowClick = (): void =>
  addEventListener(
    'click',
    event => {
      event.preventDefault();
      event.stopPropagation();
    },
    { capture: true, once: true }
  );

/** Lets the mouse pull the train by hand. Touch and trackpads already scroll it natively. */
export function dragTrain(track: HTMLElement, { hold, coast, signal }: DragOptions): void {
  const hand: { readonly pull: Pull | null } = { pull: null };

  const grab = (event: PointerEvent): void => {
    if (event.pointerType !== 'mouse' || event.button) return;
    patch(hand, { pull: { from: event.clientX, left: track.scrollLeft, moved: 0, speed: 0, at: event.timeStamp } });
  };

  const drag = (event: PointerEvent): void => {
    const { pull } = hand;
    if (!pull) return;
    const distance = event.clientX - pull.from;
    const moved = Math.max(pull.moved, Math.abs(distance));
    patch(hand, { pull: { ...pull, moved } });
    if (moved < CLICK) return;
    hold(true);
    flush();
    const before = track.scrollLeft;
    patch(track, { scrollLeft: pull.left - distance });
    const speed = mix(pull.speed, (track.scrollLeft - before) / Math.max(1, event.timeStamp - pull.at), 0.3);
    patch(hand, { pull: { ...pull, moved, speed, at: event.timeStamp } });
  };

  const drop = (event: PointerEvent): void => {
    const { pull } = hand;
    patch(hand, { pull: null });
    if (!pull || pull.moved < CLICK) return;
    swallowClick();
    setTimeout(() => {
      // Coast to whichever car the pull was heading for.
      coast(track.scrollLeft + (event.timeStamp - pull.at < 80 ? pull.speed * 320 : 0));
      setTimeout(() => hold(false), SETTLE);
    });
  };

  track.addEventListener('pointerdown', grab, { signal });
  addEventListener('pointermove', drag, { signal });
  addEventListener('pointerup', drop, { signal });
}
