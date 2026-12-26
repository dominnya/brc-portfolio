import { createSignal } from 'solid-js';

import { whenMounted } from '~/utils/dom';
import { media } from '~/utils/media';
import { patch } from '~/utils/patch';

import type { Accessor } from 'solid-js';

/** Closer than this counts as arrived. */
const CLOSE = 0.0005;

export interface Follower {
  readonly at: Accessor<number>;
  readonly ref: (element: Element) => void;
}

/** A number that chases what `watch` measures while the page scrolls, closing `rate` of the gap on every frame. */
export function followScroll(watch: (element: Element) => () => number, rate: number): Follower {
  const [at, setAt] = createSignal(0);

  const ref = whenMounted(element => {
    const stop = new AbortController();
    const measure = watch(element);
    const motion = { at: 0, goal: 0, moving: false };

    const travel = (): void => {
      const rest = motion.goal - motion.at;
      const next = media.still.matches || Math.abs(rest) < CLOSE ? motion.goal : motion.at + rest * rate;

      patch(motion, { at: next, moving: next !== motion.goal && !stop.signal.aborted });
      setAt(next);

      if (motion.moving) requestAnimationFrame(travel);
    };

    const retarget = (): void => {
      patch(motion, { goal: measure() });

      if (motion.moving) return;

      patch(motion, { moving: true });
      requestAnimationFrame(travel);
    };

    ['scroll', 'resize'].forEach(type => addEventListener(type, retarget, { passive: true, signal: stop.signal }));
    retarget();

    return () => stop.abort();
  });

  return { at, ref };
}
