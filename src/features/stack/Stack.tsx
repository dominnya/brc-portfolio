import { createSignal, For, useContext } from 'solid-js';

import { REPOSITORIES } from '~/content/repositories';
import { SKILLS } from '~/content/skills';
import { createPicks } from '~/features/stack/picks';
import { Ring } from '~/features/stack/Ring';
import * as styles from '~/features/stack/stack.styles';
import { Wall } from '~/features/stack/Wall';
import { StageContext } from '~/stage/stage';

import type { JSX } from '@solidjs/web';
import type { Repository } from '~/content/repositories';

const Skills = (): JSX.Element => (
  <dl class={styles.skills}>
    <For each={SKILLS}>
      {({ term, detail }) => (
        <div>
          <dt class={styles.skill}>{term}</dt>
          <dd class={styles.tools}>{detail}</dd>
        </div>
      )}
    </For>
  </dl>
);

/** The dot combo: connect technologies, find the projects built with them. */
export function Stack(): JSX.Element {
  const { trick } = useContext(StageContext);
  const picks = createPicks(names => trick(names.join(' + ')));
  const { picked, hits, clear } = picks;
  const [pointed, setPointed] = createSignal<Repository | undefined>(undefined);

  const verdict = (): string =>
    picked().length
      ? `${picked().join(' + ')}: ${hits().length} of ${REPOSITORIES.length}`
      : `All ${REPOSITORIES.length} public projects`;

  return (
    <section class={styles.stack} id="stack" aria-labelledby="stack-title" data-slide>
      <div class={styles.text}>
        <h2 id="stack-title">Stack</h2>
        <p class={styles.intro}>
          These are the tools I reach for most. <span class={styles.ringOnly}>Connect the dots</span>{' '}
          <span class={styles.slabsOnly}>Pick a few</span> to find what I built with them.
        </p>
        <div class={styles.live} aria-live="polite">
          <p class={styles.verdict}>{verdict()}</p>
        </div>
        <Wall picks={picks} onPoint={setPointed} />
        <button class={styles.clear} type="button" disabled={!picked().length} onClick={clear}>
          Clear<span class={styles.ringOnly}> the dots</span>
        </button>
        <Skills />
      </div>
      <Ring picks={picks} shown={pointed() ?? hits()[0]} />
    </section>
  );
}
