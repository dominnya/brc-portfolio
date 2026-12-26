import { For } from 'solid-js';

import { GITHUB } from '~/content/links';
import { REPOSITORIES } from '~/content/repositories';
import * as styles from '~/features/stack/wall.styles';

import type { JSX } from '@solidjs/web';
import type { Repository } from '~/content/repositories';
import type { Picks } from '~/features/stack/picks';

interface WallProps {
  readonly picks: Picks;
  /** Tells which project the visitor points at, if any. */
  readonly onPoint: (repository: Repository | undefined) => void;
}

/** Every project by name. Pointing at one sprays its graffiti. */
export function Wall(props: WallProps): JSX.Element {
  const { picked, hits } = props.picks;

  const fit = (repository: Repository): 'hit' | 'out' | undefined => {
    if (!picked().length) return undefined;

    return hits().includes(repository) ? 'hit' : 'out';
  };

  // A tap already opens the link.
  const hover = ({ pointerType }: PointerEvent, repository: Repository): void => {
    if (pointerType === 'mouse') props.onPoint(repository);
  };

  return (
    <ul class={styles.wall} aria-label="Projects" onPointerLeave={() => props.onPoint(undefined)}>
      <For each={REPOSITORIES}>
        {repository => (
          <li>
            <a
              class={styles.project}
              href={`${GITHUB}/${repository.repo}`}
              title={repository.stack.join(', ')}
              data-fit={fit(repository)}
              onPointerEnter={event => hover(event, repository)}
              onFocus={() => props.onPoint(repository)}
              onBlur={() => props.onPoint(undefined)}>
              {repository.name}
            </a>
          </li>
        )}
      </For>
    </ul>
  );
}
