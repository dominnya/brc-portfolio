import { createSignal, flush } from 'solid-js';

import { watchCrossing, whenMounted } from '~/utils/dom';
import { media } from '~/utils/media';
import { sprayOn } from '~/utils/splat';

import type { Accessor } from 'solid-js';

/** On the wall, not sprayed on yet, or on its way. */
export type EntrancePhase = 'there' | 'blank' | 'arriving';

export interface Entrance {
  readonly ref: (wall: HTMLElement) => void;
  readonly phase: Accessor<EntrancePhase>;
  /** It was on the wall before anyone looked. */
  readonly old: Accessor<boolean>;
}

/** Sprays a piece on the first time it is on screen. */
export function createEntrance(fromRight: Accessor<boolean>): Entrance {
  const [phase, setPhase] = createSignal<EntrancePhase>('there');
  const [old, setOld] = createSignal(true);

  const arrive = async (wall: HTMLElement): Promise<void> => {
    await wall
      .querySelector('img')!
      .decode()
      .catch(() => {});

    setPhase('arriving');
    flush();
    await sprayOn(wall, fromRight());
    setPhase('there');
  };

  const ref = whenMounted<HTMLElement>(wall => {
    // Already past it, or no motion wanted: it has been on the wall all along.
    if (media.still.matches || wall.getBoundingClientRect().top < innerHeight * 0.6) return undefined;

    setOld(false);
    setPhase('blank');

    const stop = watchCrossing(
      wall,
      ({ isIntersecting }) => {
        if (!isIntersecting) return;

        stop();
        void arrive(wall);
      },
      { threshold: 0.45 }
    );

    return stop;
  });

  return { ref, phase, old };
}
