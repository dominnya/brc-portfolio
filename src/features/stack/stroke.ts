import { createSignal } from 'solid-js';

import { TECHS } from '~/features/stack/techs';
import { onWindow } from '~/utils/dom';
import { media } from '~/utils/media';

import type { Accessor } from 'solid-js';
import type { Picks } from '~/features/stack/picks';
import type { Point } from '~/utils/math';

export interface Stroke {
  /** The end of the line that is being drawn, in percent of the ring. */
  readonly tip: Accessor<Point | null>;
  /** A press on a target, or on the dot in the middle. It picks the target right away, so a line can go on from it. */
  readonly start: (event: PointerEvent, name?: string) => void;
  /** A whole click on a target. It drops one that was on already, and is all that phones and keyboards have. */
  readonly click: (event: MouseEvent, name: string) => void;
}

/** How close to a dot a line has to pass to catch it, in percent of the ring. */
const REACH = 7;

/** Toggling the same dot again this soon, in ms, is the other half of a double click. */
const TWICE = 400;

interface Taps {
  /** Whether this press has picked something. Then the click at its end has nothing left to do. */
  readonly spent: Accessor<boolean>;
  /** A new press begins. */
  readonly renew: () => void;
  readonly tap: (name: string, time: number) => void;
}

/** Toggles a dot once per press, however shaky the hand is. */
function createTaps(toggle: Picks['toggle']): Taps {
  const [spent, setSpent] = createSignal(false);
  const [last, setLast] = createSignal({ name: '', time: 0 });

  return {
    spent,
    renew: () => {
      setSpent(false);
    },
    tap: (name, time) => {
      if (last().name === name && time - last().time < TWICE) return;

      setLast({ name, time });
      setSpent(true);
      toggle(name);
    },
  };
}

/** Lets mouse and touch draw through the dots in one stroke. Keyboards toggle them one by one. */
export function createStroke(ring: Accessor<Element | undefined>, { picked, isDead, toggle }: Picks): Stroke {
  const [drawing, setDrawing] = createSignal(false);
  const [tip, setTip] = createSignal<Point | null>(null);
  const { spent, renew, tap } = createTaps(toggle);

  const draw = ({ clientX, clientY, timeStamp }: PointerEvent): void => {
    if (!drawing()) return;

    const { left, top, width, height } = ring()!.getBoundingClientRect();
    const [across, down]: Point = [((clientX - left) / width) * 100, ((clientY - top) / height) * 100];

    setTip([across, down]);

    TECHS.filter(({ name }) => !picked().includes(name) && !isDead(name))
      .filter(({ spot }) => Math.hypot(across - spot[0], down - spot[1]) < REACH)
      .slice(0, 1)
      .forEach(({ name }) => tap(name, timeStamp));
  };

  const lift = (): void => {
    setDrawing(false);
    setTip(null);
  };

  onWindow('pointermove', draw);
  onWindow('pointerup', lift);
  onWindow('pointercancel', lift);

  return {
    tip,
    start: (event, name) => {
      renew();

      if (media.small.matches) return;

      (event.target as Element).releasePointerCapture(event.pointerId);
      setDrawing(true);

      if (name && !picked().includes(name)) tap(name, event.timeStamp);
    },
    click: ({ detail, timeStamp }, name) => {
      // Keyboards click without a press, and count no clicks.
      if (detail > 0 && spent()) return;

      tap(name, timeStamp);
    },
  };
}
