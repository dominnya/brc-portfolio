import { For, useContext } from 'solid-js';

import { CARS } from '~/content/cars';
import { createArrival } from '~/features/work/arrival';
import { Car } from '~/features/work/Car';
import { createTrain, ride } from '~/features/work/train';
import * as styles from '~/features/work/work.styles';
import { StageContext } from '~/stage/stage';

import type { JSX } from '@solidjs/web';

const STOP_COLUMNS = 2;

/** The train yard: one whole car per project, readable text on the platform. */
export function Work(): JSX.Element {
  const { liquid, trick } = useContext(StageContext);
  const train = createTrain(CARS[0]!.id);
  const arrival = createArrival(liquid);

  const rideTo = (event: MouseEvent, { id, name }: { readonly id: string; readonly name: string }): void => {
    event.preventDefault();
    ride(document.getElementById(id)!);
    trick(name.toLowerCase());
  };

  return (
    <section
      class={styles.work}
      id="work"
      aria-labelledby="work-title"
      data-phase={arrival.phase()}
      style={{ '--up': `${arrival.lift()}px` }}
      ref={arrival.ref}>
      <div class={styles.head}>
        <div>
          <h2 id="work-title">Work</h2>
          <p class={styles.intro}>Nine open-source projects, one whole car each. Drag the train, or pick a stop.</p>
        </div>
        <ol class={styles.stops} style={{ '--rows': Math.ceil(CARS.length / STOP_COLUMNS) }}>
          <For each={CARS}>
            {({ id, name }) => (
              <li>
                <a
                  class={styles.stop}
                  href={`#${id}`}
                  data-last={name.at(-1)}
                  aria-current={train.current() === id ? 'true' : undefined}
                  onClick={event => rideTo(event, { id, name })}>
                  {name}
                </a>
              </li>
            )}
          </For>
        </ol>
      </div>
      <ul class={styles.train} tabindex="0" aria-label="Projects" data-held={train.held()} ref={train.ref}>
        <For each={CARS}>{car => <Car car={car} />}</For>
      </ul>
    </section>
  );
}
