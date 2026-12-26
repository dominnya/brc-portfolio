import cab from '~/assets/train/cab.svg';
import roofHatch from '~/assets/train/roof-hatch.svg';
import skirt from '~/assets/train/skirt.svg';
import { CAB, COACH, COAT_HEIGHT } from '~/features/work/shell/coat';
import * as styles from '~/features/work/shell/shell.styles';

import type { JSX } from '@solidjs/web';

/** Which end of the train a car is at, if any. */
export type Cab = 'front' | 'back';

interface ShellProps {
  readonly cab: Cab | undefined;
  /** What the liquid wraps around. It shows through the hole in the coat. */
  readonly paint: JSX.Element;
  /** What is mounted on the wall. */
  readonly children: JSX.Element;
}

/** The white side with its hole for the paint, and the stripes below. */
const Side = (props: { readonly cab: Cab | undefined }): JSX.Element => {
  const coat = (): typeof CAB => (props.cab ? CAB : COACH);

  return (
    <>
      <svg class={styles.coat} viewBox={`0 0 ${coat().width} ${COAT_HEIGHT}`} preserveAspectRatio="none">
        <path class={styles.side} d={coat().side + coat().piece} />
        <path class={styles.edge} d={coat().piece} />
      </svg>
      <div class={styles.livery} />
      {props.cab && <img class={styles.cab} src={cab} alt="" />}
    </>
  );
};

/** One car of the monorail from Bomb Rush Cyberfunk: roof, wall, and the skirt that hangs over the beam. */
export function Shell(props: ShellProps): JSX.Element {
  return (
    <div class={styles.shell} data-cab={props.cab}>
      <div class={styles.roof}>
        <img class={styles.roofHatch} src={roofHatch} alt="" />
        <img class={styles.roofHatch} src={roofHatch} alt="" />
      </div>
      <div class={styles.wall}>
        <div class={styles.paint}>{props.paint}</div>
        <Side cab={props.cab} />
        <div class={styles.fittings}>{props.children}</div>
      </div>
      <img class={styles.skirt} src={skirt} alt="" />
    </div>
  );
}
