import { createSignal, flush } from 'solid-js';

import { watchCrossing, whenMounted } from '~/utils/dom';
import { media } from '~/utils/media';
import { growSplat } from '~/utils/splat';

import type { Accessor } from 'solid-js';

/** On the wall, not sprayed on yet, or on its way. */
export type EntrancePhase = 'there' | 'blank' | 'arriving';

export interface Entrance {
  readonly ref: (wall: HTMLElement) => void;
  readonly phase: Accessor<EntrancePhase>;
  /** It was on the wall before anyone looked. */
  readonly old: Accessor<boolean>;
}

const grow = { easing: 'cubic-bezier(0.3, 0.6, 0.3, 1)', fill: 'backwards' } as const;

/** Grows a flat coat from one side, and the picture right behind it. */
async function sprayOn(wall: HTMLElement, fromRight: boolean): Promise<void> {
  const [coat, picture] = [wall.firstElementChild!, wall.lastElementChild!];
  const { clientWidth: width, clientHeight: height } = wall;
  const from = [width * (fromRight ? 0.85 : 0.15), height * 0.6] as const;
  const reach = Math.hypot(width * 0.85, height) * 1.12;
  growSplat(coat, from, reach, { ...grow, duration: 420 });
  await growSplat(picture, from, reach, { ...grow, delay: 230, duration: 620 }).finished;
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
