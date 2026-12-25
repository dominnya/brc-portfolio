import { isServer } from '@solidjs/web';
import { createSignal, onSettled } from 'solid-js';

import type { Accessor } from 'solid-js';

type Query = Pick<MediaQueryList, 'matches' | 'addEventListener'>;

/** On the server nothing matches, so pages are rendered for a wide window with motion. */
const query = (text: string): Query => (isServer ? { matches: false, addEventListener: () => {} } : matchMedia(text));

export const media = {
  /** The visitor asked for less motion. */
  still: query('(prefers-reduced-motion: reduce)'),
  /** The phone waits below and everything stacks, same as `_small` in styles. */
  small: query('(max-width: 48rem)'),
};

/** `media.still` as a signal, for what has to react the moment it changes. */
export function createStill(): Accessor<boolean> {
  const [still, setStill] = createSignal(false);
  onSettled(() => {
    const stop = new AbortController();
    const update = (): void => void setStill(media.still.matches);
    update();
    media.still.addEventListener('change', update, { signal: stop.signal });
    return () => stop.abort();
  });
  return still;
}
