import { For } from 'solid-js';

import { Actions } from '~/components/Actions';
import { LiquidCanvas } from '~/components/LiquidCanvas';
import * as styles from '~/features/work/car.styles';
import { Pane } from '~/features/work/Pane';
import { Fittings } from '~/features/work/shell/Fittings';
import { Shell } from '~/features/work/shell/Shell';

import type { JSX } from '@solidjs/web';
import type { Car as CarContent } from '~/content/cars';
import type { Cab } from '~/features/work/shell/Shell';

/** The project's name, as sprayed on the car. */
const Piece = (props: { readonly car: CarContent }): JSX.Element => (
  <h3
    class={styles.piece}
    style={{ '--em': props.car.em[0], '--em-part': props.car.em[1] }}
    aria-label={props.car.name}
    data-lettering>
    <span aria-hidden="true">
      <For each={props.car.lettering}>{letters => <span class={styles.part}>{letters}</span>}</For>
    </span>
  </h3>
);

/** One car of the train: the project in paint, and readable text on the platform below. */
export function Car(props: { readonly car: CarContent; readonly cab: Cab | undefined }): JSX.Element {
  const doors = (): boolean => !props.cab && !props.car.side;

  return (
    <li
      class={styles.car}
      id={props.car.id}
      data-side={props.car.side}
      data-flipped={props.car.flipped}
      data-end={props.cab}
      data-doors={doors()}>
      <Shell
        cab={props.cab}
        paint={
          <>
            <LiquidCanvas zoom={0.95} {...props.car.paint} />
            <Piece car={props.car} />
          </>
        }>
        <Fittings doors={doors()} grille={Boolean(props.car.side)} />
        <Pane content={props.car.window} />
        <p class={styles.sign}>
          <span>{props.car.sign[0]}</span>
          <span class={styles.since}>{props.car.sign[1]}</span>
        </p>
      </Shell>
      <div class={styles.platform}>
        <p>{props.car.text}</p>
        <Actions links={props.car.links} layout="list" />
      </div>
    </li>
  );
}
