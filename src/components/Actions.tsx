import { For } from 'solid-js';

import * as styles from '~/components/actions.styles';

import type { JSX } from '@solidjs/web';
import type { Link } from '~/content/links';

interface ActionsProps {
  readonly links: readonly Link[];
  readonly layout: 'row' | 'list';
}

/** What to do next, as links. */
export function Actions(props: ActionsProps): JSX.Element {
  return (
    <p class={styles.groups[props.layout]} data-layout={props.layout}>
      <For each={props.links}>
        {({ label, href }) => (
          <a class={styles.link} href={href} data-last={label.at(-1)}>
            {label}
          </a>
        )}
      </For>
    </p>
  );
}
