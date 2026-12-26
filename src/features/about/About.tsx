import { For } from 'solid-js';

import portrait from '~/assets/img/dominnya.webp';
import { LiquidCanvas } from '~/components/LiquidCanvas';
import { ABOUT } from '~/content/profile';
import * as styles from '~/features/about/about.styles';

import type { JSX } from '@solidjs/web';

export function About(): JSX.Element {
  return (
    <section class={styles.about} id="about" aria-labelledby="about-title" data-slide>
      <figure class={styles.scene}>
        <div class={styles.sky}>
          <LiquidCanvas floor zoom={1.3} seed={3.3} turn={2} />
        </div>
        <img class={styles.portrait} src={portrait} width="912" height="723" loading="lazy" alt={ABOUT.portrait} />
        <figcaption class={styles.caption}>{ABOUT.caption}</figcaption>
      </figure>
      <div class={styles.text}>
        <h2 id="about-title">About</h2>
        <For each={ABOUT.story}>{paragraph => <p class={styles.paragraph}>{paragraph}</p>}</For>
        <dl class={styles.facts}>
          <For each={ABOUT.facts}>
            {({ term, detail }) => (
              <div>
                <dt class={styles.term}>{term}</dt>
                <dd class={styles.detail}>{detail}</dd>
              </div>
            )}
          </For>
        </dl>
      </div>
    </section>
  );
}
