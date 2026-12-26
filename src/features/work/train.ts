import { createSignal } from 'solid-js';

import { dragTrain } from '~/features/work/drag';
import { whenMounted } from '~/utils/dom';
import { closest } from '~/utils/math';
import { media } from '~/utils/media';

import type { Accessor } from 'solid-js';

export interface Train {
  readonly ref: (track: HTMLElement) => void;
  /** The car at the platform. */
  readonly current: Accessor<string>;
  /** The visitor is pulling the train by hand. */
  readonly held: Accessor<boolean>;
}

export const carsOf = (track: HTMLElement): readonly HTMLElement[] => [...track.children] as HTMLElement[];

const startOf = (car: HTMLElement): number =>
  car.offsetLeft - (car.parentElement!.firstElementChild as HTMLElement).offsetLeft;

/** The car whose left edge is nearest to a place on the track. */
export const carNear = (track: HTMLElement, place: number): HTMLElement =>
  closest(carsOf(track), car => Math.abs(startOf(car) - place))!;

/** Scrolls the train until this car is at the platform. */
export function ride(car: HTMLElement): void {
  car.parentElement!.scrollTo({ left: startOf(car), behavior: media.still.matches ? 'auto' : 'smooth' });
}

/** Keeps track of the train as it scrolls or gets pulled. */
export function createTrain(first: string): Train {
  const [current, setCurrent] = createSignal(first);
  const [held, setHeld] = createSignal(false);

  const ref = whenMounted<HTMLElement>(track => {
    const stop = new AbortController();

    const look = (): void => {
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;

      setCurrent((atEnd ? carsOf(track).at(-1)! : carNear(track, track.scrollLeft)).id);
    };

    track.addEventListener('scroll', look, { passive: true, signal: stop.signal });
    dragTrain(track, { hold: setHeld, coast: place => ride(carNear(track, place)), signal: stop.signal });
    look();

    return () => stop.abort();
  });

  return { ref, current, held };
}
