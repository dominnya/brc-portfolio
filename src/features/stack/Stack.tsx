import { For, useContext } from 'solid-js';

import { GITHUB } from '~/content/links';
import { REPOSITORIES } from '~/content/repositories';
import { SKILLS } from '~/content/skills';
import { createPicks } from '~/features/stack/picks';
import { Ring } from '~/features/stack/Ring';
import * as styles from '~/features/stack/stack.styles';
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

  const verdict = (): string =>
    picked().length
      ? `${picked().join(' + ')}: ${hits().length || 'none'} of ${REPOSITORIES.length}`
      : `All ${REPOSITORIES.length} public projects`;
  const fit = (repository: Repository): 'hit' | 'out' | undefined => {
    if (!picked().length) return undefined;
    return hits().includes(repository) ? 'hit' : 'out';
  };

  return (
    <section class={styles.stack} id="stack" aria-labelledby="stack-title">
      <div class={styles.text}>
        <h2 id="stack-title">Stack</h2>
        <p class={styles.intro}>
          These are the tools I reach for most. Connect the dots to find what I built with them.
        </p>
        <div class={styles.live} aria-live="polite">
          <p class={styles.verdict}>{verdict()}</p>
        </div>
        <ul class={styles.wall} aria-label="Projects">
          <For each={REPOSITORIES}>
            {repository => (
              <li>
                <a
                  class={styles.project}
                  href={`${GITHUB}/${repository.repo}`}
                  title={repository.stack.join(', ')}
                  data-fit={fit(repository)}>
                  {repository.name}
                </a>
              </li>
            )}
          </For>
        </ul>
        <button class={styles.clear} type="button" disabled={!picked().length} onClick={clear}>
          Clear the dots
        </button>
      </div>
      <Ring picks={picks} />
      <Skills />
    </section>
  );
}
