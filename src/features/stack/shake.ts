import { media } from '~/utils/media';

import type { Point } from '~/utils/math';

/** How far it goes each time, in CSS px. */
const SWINGS = [0, 11, -6, 3, 0];

/** Knocks the circle towards the dot that was hit, and lets it settle. Not on phones, where the dots are a list. */
export function shakeTowards(ring: Element | undefined, [across, down]: Point): void {
  if (media.small.matches || media.still.matches) return;

  ring?.animate(
    { translate: SWINGS.map(swing => `${((across - 50) / 50) * swing}px ${((down - 50) / 50) * swing}px`) },
    { duration: 340, easing: 'ease-out' }
  );
}
