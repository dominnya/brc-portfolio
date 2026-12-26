import { For } from 'solid-js';

import { LiquidCanvas } from '~/components/LiquidCanvas';
import { HERO } from '~/content/profile';
import * as styles from '~/features/hero/hero.styles';
import { Panel } from '~/features/hero/Panel';

import type { JSX } from '@solidjs/web';

export function Hero(): JSX.Element {
  return (
    <section class={styles.hero} id="home" data-slide>
      <div class={styles.sky}>
        <LiquidCanvas zoom={1.2} seed={1.3} />
        <h1 class={styles.name} aria-label={HERO.name} data-lettering>
          <span aria-hidden="true">
            <For each={HERO.lettering}>{syllable => <span class={styles.syllable}>{syllable}</span>}</For>
          </span>
        </h1>
      </div>
      <Panel />
    </section>
  );
}
