import { For, useContext } from 'solid-js';

import { CARS } from '~/content/cars';
import { createArrival } from '~/features/work/arrival';
import { Car } from '~/features/work/Car';
import { LineMap } from '~/features/work/LineMap';
import { createTrain, ride } from '~/features/work/train';
import * as styles from '~/features/work/work.styles';
import { StageContext } from '~/stage/stage';

import type { JSX } from '@solidjs/web';
import type { Car as CarContent } from '~/content/cars';

/** The train has a cab at both ends. */
const CABS = new Map([
  [CARS[0], 'front'],
  [CARS.at(-1), 'back'],
] as const);

/** The train yard: one whole car per project, readable text on the platform. */
export function Work(): JSX.Element {
  const { liquid, trick } = useContext(StageContext);
  const train = createTrain(CARS[0]!.id);
  const arrival = createArrival(liquid);

  const rideTo = (event: MouseEvent, { id, name }: CarContent): void => {
    event.preventDefault();
    ride(document.getElementById(id)!);
    trick(name.toLowerCase());
  };

  return (
    <section
      class={styles.work}
      id="work"
      data-slide
      aria-labelledby="work-title"
      data-phase={arrival.phase()}
      style={{ '--up': `${arrival.lift()}px` }}
      ref={arrival.ref}>
      <div class={styles.head}>
        <h2 id="work-title">Work</h2>
        <div class={styles.guide}>
          <p class={styles.intro}>Nine open-source projects, one whole car each. Drag the train, or pick a stop.</p>
          <LineMap current={train.current()} onPick={rideTo} />
        </div>
      </div>
      <div class={styles.track}>
        <ul class={styles.train} tabindex="0" aria-label="Projects" data-held={train.held()} ref={train.ref}>
          <For each={CARS}>{car => <Car car={car} cab={CABS.get(car)} />}</For>
        </ul>
      </div>
    </section>
  );
}
