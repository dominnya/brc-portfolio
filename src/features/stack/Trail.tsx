import { For } from 'solid-js';

import * as styles from '~/features/stack/trail.styles';

import type { JSX } from '@solidjs/web';
import type { Point } from '~/utils/math';

interface TrailProps {
  /** Where the line has been, from the middle of the circle on. In percent of its box. */
  readonly points: readonly Point[];
  readonly onStart: (event: PointerEvent) => void;
}

/** What the painter leaves behind: a see-through band to every target, and a golden ring where the hand is now. */
export function Trail(props: TrailProps): JSX.Element {
  const hand = (): Point => props.points.at(-1)!;

  const bands = (): readonly (readonly [Point, Point])[] =>
    props.points.slice(1).map((point, index) => [props.points[index]!, point]);

  return (
    <svg class={styles.trail} viewBox="0 0 100 100" aria-hidden="true">
      <For each={bands()} keyed={false}>
        {band => <line class={styles.band} x1={band()[0][0]} y1={band()[0][1]} x2={band()[1][0]} y2={band()[1][1]} />}
      </For>
      <circle class={styles.start} cx="50" cy="50" r="2.700" onPointerDown={event => props.onStart(event)} />
      <g style={{ transform: `translate(${hand()[0]}px, ${hand()[1]}px)` }}>
        <path
          class={styles.ring}
          d="M-4.600-1.500A4.840 4.840 0 0 1 3-3.800M4.700 1.200A4.840 4.840 0 0 1-3.200 3.600M-6.600 2.400A7 7 0 0 1-1.800-6.800M6.700-2A7 7 0 0 1 1.600 6.800"
        />
      </g>
    </svg>
  );
}
