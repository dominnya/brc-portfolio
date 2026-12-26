import { Show, useContext } from 'solid-js';

import * as styles from '~/features/combo/combo.styles';
import { StageContext } from '~/stage/stage';
import { whenMounted } from '~/utils/dom';

import type { JSX } from '@solidjs/web';

/** How long a combo lasts without another trick, in ms. */
const PATIENCE = 5000;

const describe = (count: number): string => {
  if (!count) return '';

  return count === 1 ? '1 trick' : `${count} trick combo`;
};

/** Counts what the visitor pokes, until it runs dry. */
export function ComboMeter(): JSX.Element {
  const { combo, dropCombo } = useContext(StageContext);

  const drain = (bar: Element) => {
    const drained = bar.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], PATIENCE);

    drained.addEventListener('finish', dropCombo);

    return () => drained.cancel();
  };

  return (
    <div class={styles.meter} data-on={combo().live} aria-hidden="true">
      <p class={styles.trickName}>{combo().name}</p>
      <p class={styles.trickCount}>{describe(combo().count)}</p>
      <div class={styles.track}>
        <Show when={combo().live ? combo() : null} keyed>
          <div class={styles.fill} ref={whenMounted(drain)} />
        </Show>
      </div>
    </div>
  );
}
