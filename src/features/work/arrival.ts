import { createSignal } from 'solid-js';

import { carsOf } from '~/features/work/train';
import { watchCrossing, whenMounted } from '~/utils/dom';
import { media } from '~/utils/media';
import { patch } from '~/utils/patch';
import { pause } from '~/utils/time';

import type { Accessor } from 'solid-js';
import type { Liquid } from '~/liquid/liquid';

/** The train waits off screen, gets drawn once see-through, and pulls in. */
export type Phase = 'waiting' | 'warming' | 'arrived';

export interface Arrival {
  readonly ref: (section: HTMLElement) => void;
  readonly phase: Accessor<Phase>;
  /** How far the train is lifted while it warms up, in CSS px. */
  readonly lift: Accessor<number>;
}

/** The longest the train waits for its warm-up, how long that shows it, and how long it takes to pull in. In ms. */
const PATIENCE = 1000;
const GLIMPSE = 250;
const PULL_IN = 1600;

/** Loads everything the first cars show. */
async function load(track: HTMLElement, liquid: Liquid): Promise<void> {
  const first = carsOf(track).filter(car => car.offsetLeft < innerWidth);
  const images = first.flatMap(car => [...car.querySelectorAll('img')]);

  await Promise.all([
    liquid.prepare(first.flatMap(car => car.querySelector('canvas') ?? [])),
    ...images.map(image =>
      patch(image, { loading: 'eager' })
        .decode()
        .catch(() => {})
    ),
  ]);
}

/**
 * The train pulls in when Work is about halfway up the screen. Everything slow is done before that, right after the page
 * opens, so nothing heavy is left for the way in. If it takes too long, the train leaves anyway.
 */
export function createArrival(liquid: Liquid): Arrival {
  const [phase, setPhase] = createSignal<Phase>('waiting');
  const [lift, setLift] = createSignal(0);

  // The first time a browser draws a car it can freeze for 150 ms. Get that over with: for a moment the train really is
  // on screen, lifted there if need be, but see-through.
  const warmUp = async (track: HTMLElement): Promise<void> => {
    await load(track, liquid);

    if (media.still.matches || phase() === 'arrived') return;

    const { top, height } = track.getBoundingClientRect();

    setLift(Math.min(0, innerHeight - height - top));
    setPhase('warming');
    await pause(GLIMPSE);
    setPhase(now => (now === 'warming' ? 'waiting' : now));
  };

  const ref = whenMounted<HTMLElement>(section => {
    const ready = warmUp(section.querySelector('ul')!);

    const pullIn = async ({ isIntersecting }: IntersectionObserverEntry): Promise<void> => {
      if (!isIntersecting || phase() === 'arrived') return;

      await Promise.race([ready, pause(PATIENCE)]);
      setPhase('arrived');
      setTimeout(liquid.settle, PULL_IN);
    };

    return watchCrossing(section, pullIn, { rootMargin: '0px 0px -45%' });
  });

  return { ref, phase, lift };
}
