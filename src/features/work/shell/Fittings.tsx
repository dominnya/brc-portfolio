import door from '~/assets/train/door.svg';
import grille from '~/assets/train/grille.svg';
import hatch from '~/assets/train/hatch.svg';
import * as styles from '~/features/work/shell/fittings.styles';

import type { JSX } from '@solidjs/web';

/** Doors where there is room for them. The cabs have none, and next to a short name they would be in its way. */
export function Fittings(props: { readonly doors: boolean; readonly grille: boolean }): JSX.Element {
  return (
    <>
      {props.doors ? <img class={styles.doors} src={door} alt="" /> : <img class={styles.hatch} src={hatch} alt="" />}
      {props.grille && <img class={styles.grille} src={grille} alt="" />}
    </>
  );
}
