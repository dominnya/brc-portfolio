import { createMemo, Repeat, Show } from 'solid-js';

import { flightView, MAP_SIZE } from '~/features/phone/flight/flight-view';
import * as styles from '~/features/phone/flight/flight.styles';
import { MAP, PEAKS } from '~/features/phone/flight/map-data';

import type { JSX } from '@solidjs/web';
import type { MapKind } from '~/features/phone/flight/flight-view';

const PLANE =
  'M0-11C1.3-11 1.9-9 1.9-7V-3L11 3.4V5.6L1.9 3V7.6L4.6 9.6V11L0 9.9L-4.6 11V9.6L-1.9 7.6V3L-11 5.6V3.4L-1.9-3V-7C-1.9-9-1.3-11 0-11Z';

const CITIES = ['Kazan', 'Tbilisi'];

interface FlightMapProps {
  readonly kind: MapKind;
  /** The share of the flight that is behind, from 0 to 1. */
  readonly progress: number;
  readonly class?: string;
}

/** The flight from Kazan to Tbilisi. */
export function FlightMap(props: FlightMapProps): JSX.Element {
  const view = createMemo(() => flightView(props.kind, props.progress));

  return (
    <svg class={props.class} viewBox={`0 0 ${MAP_SIZE[props.kind].join(' ')}`} aria-hidden="true">
      <g transform={view().world}>
        <path class={styles.shore} d={MAP.land} transform={view().shore} />
        <path class={styles.land} d={MAP.land} />
        <path class={styles.georgia} d={MAP.georgia} />
        <path class={styles.lakes} d={MAP.lakes} />
        <path class={styles.rivers} d={MAP.rivers} />
      </g>
      <Repeat count={PEAKS.length}>
        {index => <path class={styles.peak} d="M-6 4L0-6L6 4Z" transform={view().peaks[index]} />}
      </Repeat>
      <path class={styles.ahead} d={view().ahead} />
      <path class={styles.flown} d={view().flown} />
      <Repeat count={CITIES.length}>
        {index => (
          <path
            class={styles.airport}
            d="M0-4L4 0L0 4L-4 0Z"
            transform={view().airports[index]!.place}
            data-on={view().airports[index]!.passed}
          />
        )}
      </Repeat>
      <Show when={props.kind === 'window'}>
        <Repeat count={CITIES.length}>
          {index => (
            <text
              class={styles.label}
              x={view().airports[index]!.at[0] + 15}
              y={view().airports[index]!.at[1] + 4}
              visibility={view().airports[index]!.named ? 'visible' : 'hidden'}>
              {CITIES[index]}
            </text>
          )}
        </Repeat>
      </Show>
      <path class={styles.plane} d={PLANE} transform={view().plane} />
      <Show when={props.kind === 'window'}>
        <text class={styles.label} x="9" y="17">
          {view().left}
        </text>
      </Show>
    </svg>
  );
}
