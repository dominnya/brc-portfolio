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

/** The speed of a pull that has just moved the train on by so much. Evened out, because mouse events come in bursts. */
const speedOf = (pull: Pull, travelled: number, at: number): number =>
  mix(pull.speed, travelled / Math.max(1, at - pull.at), 0.3);

/** Lets the train coast to whichever car the pull was heading for. It snaps again once it is there. */
function letGo(track: HTMLElement, pull: Pull, { hold, coast }: DragOptions, at: number): void {
  const rollsOn = at - pull.at < 80;

  setTimeout(() => {
    coast(track.scrollLeft + (rollsOn ? pull.speed * 320 : 0));
    setTimeout(() => hold(false), SETTLE);
  });
}

/** Lets the mouse pull the train by hand. Touch and trackpads already scroll it natively. */
export function dragTrain(track: HTMLElement, options: DragOptions): void {
  const { hold, signal } = options;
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

    const speed = speedOf(pull, track.scrollLeft - before, event.timeStamp);

    patch(hand, { pull: { ...pull, moved, speed, at: event.timeStamp } });
  };

  const drop = (event: PointerEvent): void => {
    const { pull } = hand;

    patch(hand, { pull: null });

    if (!pull || pull.moved < CLICK) return;

    swallowClick();
    letGo(track, pull, options, event.timeStamp);
  };

  track.addEventListener('pointerdown', grab, { signal });
  addEventListener('pointermove', drag, { signal });
  addEventListener('pointerup', drop, { signal });
}
