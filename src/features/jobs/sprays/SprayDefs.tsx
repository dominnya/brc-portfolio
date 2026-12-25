import { spoken } from '~/components/shared.styles';
import { SHAPES } from '~/features/jobs/sprays/shapes';
import * as styles from '~/features/jobs/sprays/spray.styles';

import type { JSX } from '@solidjs/web';

const { size, letters } = SHAPES.gratio;

/** The letters of the slab as a cut-out, and a filter that turns any picture into one flat coat of paint. */
export function SprayDefs(): JSX.Element {
  return (
    <svg class={spoken} aria-hidden="true">
      <clipPath id="slab-letters" clipPathUnits="objectBoundingBox">
        <path transform={`scale(${1 / size[0]} ${1 / size[1]})`} d={letters} />
      </clipPath>
      <filter id="spray-coat" color-interpolation-filters="sRGB">
        <feFlood class={styles.flood} />
        <feComposite in2="SourceAlpha" operator="in" />
      </filter>
    </svg>
  );
}
