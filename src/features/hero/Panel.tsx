import { Actions } from '~/components/Actions';
import { TELEGRAM } from '~/content/links';
import { HERO, REP } from '~/content/profile';
import * as styles from '~/features/hero/panel.styles';

import type { JSX } from '@solidjs/web';

const ACTIONS = [
  { label: 'See the work', href: '#work' },
  { label: 'DM me', href: TELEGRAM },
];

/** What I do, where to go next, and the REP counter. */
export function Panel(): JSX.Element {
  return (
    <div class={styles.panel}>
      <p class={styles.nameTag}>{HERO.speaker}</p>
      <p class={styles.line}>{HERO.line}</p>
      <Actions links={ACTIONS} layout="row" />
      <a class={styles.rep} href={REP.href}>
        <span class={styles.repLabel}>REP</span>
        <b class={styles.repCount}>{REP.stars}</b>
        <span class={styles.repUnit}>stars on GitHub</span>
      </a>
    </div>
  );
}
