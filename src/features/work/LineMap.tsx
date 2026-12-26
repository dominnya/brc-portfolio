import { For } from 'solid-js';

import { CARS } from '~/content/cars';
import * as styles from '~/features/work/line-map.styles';

import type { JSX } from '@solidjs/web';
import type { Car } from '~/content/cars';

interface LineMapProps {
  readonly current: string;
  readonly onPick: (event: MouseEvent, car: Car) => void;
}

/** The strip above a metro door: one dot per stop, and only the stop you are at has a name. */
export function LineMap(props: LineMapProps): JSX.Element {
  const at = (): number => CARS.findIndex(({ id }) => id === props.current);

  return (
    <div class={styles.map} style={{ '--stops': CARS.length, '--at': at() }}>
      <div class={styles.here} aria-hidden="true">
        <i class={styles.train} />
      </div>
      <ol class={styles.line} aria-label="Stops">
        <For each={CARS}>
          {car => (
            <li class={styles.stop}>
              <a
                class={styles.link}
                href={`#${car.id}`}
                aria-current={props.current === car.id ? 'true' : undefined}
                onClick={event => props.onPick(event, car)}>
                <span class={styles.name}>{car.name}</span>
              </a>
            </li>
          )}
        </For>
      </ol>
    </div>
  );
}
