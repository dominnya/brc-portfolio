import { createMemo, For } from 'solid-js';

import * as styles from '~/features/stack/ring.styles';
import { RingWord } from '~/features/stack/RingWord';
import { createStroke } from '~/features/stack/stroke';
import { builtWith, TECHS } from '~/features/stack/techs';
import { createRef } from '~/utils/dom';
import { media } from '~/utils/media';

import type { JSX } from '@solidjs/web';
import type { Picks } from '~/features/stack/picks';

/** The circle of technologies. Connect the dots, and the first match gets painted inside. */
export function Ring(props: { readonly picks: Picks }): JSX.Element {
  const [ring, setRing] = createRef();
  const { picked, hits, toggle } = props.picks;
  const { tip, start } = createStroke(ring, props.picks);

  const line = createMemo(() => {
    const spots = picked().map(name => TECHS.find(tech => tech.name === name)!.spot);
    return [...spots, ...(spots.length && tip() ? [tip()!] : [])].map(spot => spot.join(',')).join(' ');
  });
  const word = createMemo(() => hits()[0]?.name ?? (picked().length ? 'Soon' : 'Pick'));
  const isOn = (name: string): boolean => picked().includes(name);
  const isDead = (name: string): boolean =>
    !isOn(name) && picked().length > 0 && !builtWith([...picked(), name]).length;

  return (
    <div class={styles.ring} ref={setRing}>
      <RingWord text={word()} />
      <svg class={styles.lines} viewBox="0 0 100 100" aria-hidden="true">
        <polyline class={styles.under} points={line()} />
        <polyline class={styles.over} points={line()} />
      </svg>
      <div class={styles.dots} role="group" aria-label="Technologies">
        <For each={TECHS}>
          {({ name, uses, spot, label }) => (
            <button
              class={styles.dot({ label })}
              style={{ '--x': `${spot[0]}%`, '--y': `${spot[1]}%` }}
              type="button"
              aria-pressed={isOn(name) ? 'true' : 'false'}
              data-dead={isDead(name)}
              onPointerDown={event => start(event, name)}
              onClick={event => (event.detail === 0 || media.small.matches) && toggle(name)}>
              <i class={styles.knob} />
              {name}
              <small class={styles.uses} title={`${uses} projects`}>
                {uses}
              </small>
            </button>
          )}
        </For>
      </div>
    </div>
  );
}
