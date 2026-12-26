import * as styles from '~/features/stack/cell.styles';

import type { JSX } from '@solidjs/web';

/** Two round cells with a thin waist: the inner one is around 0 0, the outer one straight above it. */
const TWO_CELLS =
  'M9.200-6A11 11 0 1 1-9.200-6C-5.500-10.500-3-11-2.900-13.750C-3-16.500-5.500-17-9.200-21.500A11 11 0 1 1 9.200-21.500C5.500-17 3-16.500 2.900-13.750C3-11 5.500-10.500 9.200-6Z';

/** A target like in the game: black when it leads nowhere, yellow inside when it does, and all yellow once it is hit. */
export function Cell(props: { readonly turn: number }): JSX.Element {
  return (
    <svg class={styles.cell} viewBox="-28 -28 56 56" style={{ '--turn': `${props.turn}deg` }} aria-hidden="true">
      <g transform="translate(0 13.75)">
        <path class={styles.edge} d={TWO_CELLS} />
        <path class={styles.body} d={TWO_CELLS} />
        <circle class={styles.inner} r="10.500" />
      </g>
    </svg>
  );
}
