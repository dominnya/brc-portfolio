import { For, Match, Switch } from 'solid-js';

import frame from '~/assets/train/window.svg';
import * as styles from '~/features/work/pane.styles';

import type { JSX } from '@solidjs/web';
import type { CarWindow, Picture } from '~/content/cars';

type Kind<Name extends CarWindow['kind']> = Extract<CarWindow, { readonly kind: Name }>;

const only = <Name extends CarWindow['kind']>(content: CarWindow, kind: Name): Kind<Name> | undefined =>
  content.kind === kind ? (content as Kind<Name>) : undefined;

const Badge = (props: Picture): JSX.Element => (
  <img src={props.src} width="200" height="200" loading="lazy" alt={props.alt} />
);

/** The window of the car. Behind it is a screenshot, a row of badges or a few lines of a terminal. */
export function Pane(props: { readonly content: CarWindow }): JSX.Element {
  return (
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
      <img class={styles.frame} src={frame} alt="" />
    </figure>
  );
}
