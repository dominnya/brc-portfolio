import { For, Match, Switch } from 'solid-js';

import { Actions } from '~/components/Actions';
import { LiquidCanvas } from '~/components/LiquidCanvas';
import * as styles from '~/features/work/car.styles';

import type { JSX } from '@solidjs/web';
import type { Car as CarContent, CarWindow, Picture } from '~/content/cars';

type Kind<Name extends CarWindow['kind']> = Extract<CarWindow, { readonly kind: Name }>;

const only = <Name extends CarWindow['kind']>(content: CarWindow, kind: Name): Kind<Name> | undefined =>
  content.kind === kind ? (content as Kind<Name>) : undefined;

const Badge = (props: Picture): JSX.Element => (
  <img src={props.src} width="200" height="200" loading="lazy" alt={props.alt} />
);

/** A screenshot, a row of badges or a few lines of a terminal. */
const Pane = (props: { readonly content: CarWindow }): JSX.Element => (
  <figure class={styles.pane}>
    <Switch>
      <Match when={only(props.content, 'shot')}>
        {shot => (
          <img
            class={styles.shot}
            src={shot().picture.src}
            width="960"
            height={shot().height}
            loading="lazy"
            alt={shot().picture.alt}
          />
        )}
      </Match>
      <Match when={only(props.content, 'ranks')}>
        {ranks => (
          <div class={styles.ranks}>
            <For each={ranks().pictures}>{picture => <Badge {...picture} />}</For>
          </div>
        )}
      </Match>
      <Match when={only(props.content, 'code')}>{terminal => <pre class={styles.code}>{terminal().code}</pre>}</Match>
    </Switch>
  </figure>
);

/** One car of the train: the project in paint, and readable text on the platform below. */
export function Car(props: { readonly car: CarContent }): JSX.Element {
  return (
    <li class={styles.car} id={props.car.id}>
      <div class={styles.body} data-side={props.car.side} data-flipped={props.car.flipped}>
        <LiquidCanvas zoom={0.95} {...props.car.paint} />
        <h3
          class={styles.piece}
          style={{ '--em': props.car.em[0], '--em-part': props.car.em[1] }}
          aria-label={props.car.name}
          data-lettering>
          <span aria-hidden="true">
            <For each={props.car.lettering}>{letters => <span class={styles.part}>{letters}</span>}</For>
          </span>
        </h3>
        <Pane content={props.car.window} />
        <p class={styles.sign}>
          <span>{props.car.sign[0]}</span>
          <span class={styles.since}>{props.car.sign[1]}</span>
        </p>
      </div>
      <div class={styles.platform}>
        <p class={styles.about}>{props.car.text}</p>
        <Actions links={props.car.links} />
      </div>
    </li>
  );
}
