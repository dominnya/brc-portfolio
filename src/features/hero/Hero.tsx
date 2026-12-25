import { For } from 'solid-js';

import { Actions } from '~/components/Actions';
import { LiquidCanvas } from '~/components/LiquidCanvas';
import { TELEGRAM } from '~/content/links';
import { HERO, REP } from '~/content/profile';
import * as styles from '~/features/hero/hero.styles';

import type { JSX } from '@solidjs/web';

const ACTIONS = [
  { label: 'See the work', href: '#work' },
  { label: 'DM me', href: TELEGRAM },
];

export function Hero(): JSX.Element {
  return (
    <section class={styles.hero} id="home">
      <div class={styles.sky}>
        <LiquidCanvas zoom={1.2} seed={1.3} />
        <h1 class={styles.name} aria-label={HERO.name} data-lettering>
          <span aria-hidden="true">
            <For each={HERO.lettering}>{syllable => <span class={styles.syllable}>{syllable}</span>}</For>
          </span>
        </h1>
      </div>
      <div class={styles.panel}>
        <p class={styles.nameTag}>{HERO.speaker}</p>
        <p class={styles.line}>{HERO.line}</p>
        <Actions links={ACTIONS} />
        <a class={styles.rep} href={REP.href}>
          <span class={styles.repLabel}>REP</span>
          <b class={styles.repCount}>{REP.stars}</b>
          <span class={styles.repUnit}>stars on GitHub</span>
        </a>
      </div>
    </section>
  );
}
