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
  /** Starts on a target, or on the dot in the middle. */
  readonly start: (event: PointerEvent, name?: string) => void;
}

/** How close to a dot a line has to pass to catch it, in percent of the ring. */
const REACH = 7;

/** Lets mouse and touch draw through the dots in one stroke. Keyboards toggle them one by one. */
export function createStroke(ring: Accessor<Element | undefined>, { picked, isDead, toggle }: Picks): Stroke {
  const [drawing, setDrawing] = createSignal(false);
  const [tip, setTip] = createSignal<Point | null>(null);

  const draw = ({ clientX, clientY }: PointerEvent): void => {
    if (!drawing()) return;

    const { left, top, width, height } = ring()!.getBoundingClientRect();
    const [across, down]: Point = [((clientX - left) / width) * 100, ((clientY - top) / height) * 100];

    setTip([across, down]);

    TECHS.filter(({ name }) => !picked().includes(name) && !isDead(name))
      .filter(({ spot }) => Math.hypot(across - spot[0], down - spot[1]) < REACH)
      .slice(0, 1)
      .forEach(({ name }) => toggle(name));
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
      if (media.small.matches) return;

      (event.target as Element).releasePointerCapture(event.pointerId);
      setDrawing(true);

      if (name) toggle(name);
    },
  };
}
