import { createSignal } from 'solid-js';

import { followScroll } from '~/utils/follow-scroll';
import { clamp } from '~/utils/math';
import { media } from '~/utils/media';

import type { Accessor } from 'solid-js';

/** One stretch of the rail, with a spark that rides it as the page scrolls. */
export interface Rail {
  readonly ref: (job: Element) => void;
  readonly heat: Accessor<string>;
  readonly spark: Accessor<string | undefined>;
}

/** The ride starts and ends this far off the screen, in CSS px. */
const OVERSHOOT = 70;
const SLOPE = 0.09;
const TURN = 540;

/** `back` rides run from right to left. */
export function createRail(back: Accessor<boolean>): Rail {
  const [width, setWidth] = createSignal(0);

  const { at, ref } = followScroll(
    job => () => {
      setWidth(job.clientWidth);

      // On a slide at rest the spark is most of the way along. On a longer page it starts when the rail comes up.
      const [start, span] = media.slides.matches ? [1.9, 1.3] : [1.04, 0.62];

      return clamp((innerHeight * start - job.getBoundingClientRect().bottom) / (innerHeight * span));
    },
    0.1
  );

  const ridden = (): number => at() * (width() + OVERSHOOT * 2) - OVERSHOOT;

  return {
    ref,
    heat: () => `scaleX(${width() ? clamp(ridden() / width()) : 0})`,
    spark: () => {
      if (!width()) return undefined;

      const [across, turn] = back() ? [width() - ridden(), -at() * TURN] : [ridden(), at() * TURN];

      return `translate(${across}px, ${ridden() * SLOPE}px) rotate(${turn}deg)`;
    },
  };
}
