import { createMemo, For } from 'solid-js';

import { LiquidCanvas } from '~/components/LiquidCanvas';
import { Dot } from '~/features/stack/Dot';
import * as styles from '~/features/stack/ring.styles';
import { RingPiece } from '~/features/stack/RingPiece';
import { shakeTowards } from '~/features/stack/shake';
import { createStroke } from '~/features/stack/stroke';
import { TECHS } from '~/features/stack/techs';
import { Trail } from '~/features/stack/Trail';
import { createRef } from '~/utils/dom';

import type { JSX } from '@solidjs/web';
import type { Repository } from '~/content/repositories';
import type { Picks } from '~/features/stack/picks';
import type { Point } from '~/utils/math';

interface RingProps {
  readonly picks: Picks;
  /** The project whose graffiti goes on the spot. */
  readonly shown: Repository | undefined;
}

const MIDDLE: Point = [50, 50];

const spotOf = (name: string): Point => TECHS.find(tech => tech.name === name)!.spot;

/** The circle of technologies around an empty graffiti spot. Connect the dots, and the first match gets painted on it. */
export function Ring(props: RingProps): JSX.Element {
  const [ring, setRing] = createRef();
  const { picked, isDead } = props.picks;

  const toggle = (name: string): void => {
    if (isDead(name)) return;

    shakeTowards(ring(), spotOf(name));
    props.picks.toggle(name);
  };

  const { tip, start, click } = createStroke(ring, { ...props.picks, toggle });

  const points = createMemo<readonly Point[]>(() => [MIDDLE, ...picked().map(spotOf), ...(tip() ? [tip()!] : [])]);
  const isOn = (name: string): boolean => picked().includes(name);

  return (
    <div class={styles.ring} ref={setRing}>
      <div class={styles.spot}>
        <div class={styles.paint}>
          <LiquidCanvas empty zoom={0.8} seed={3.7} />
        </div>
        <RingPiece repository={props.shown} />
      </div>
      <Trail points={points()} onStart={start} />
      <div class={styles.dots} role="group" aria-label="Technologies">
        <For each={TECHS}>
          {tech => <Dot tech={tech} on={isOn(tech.name)} dead={isDead(tech.name)} onStart={start} onClick={click} />}
        </For>
      </div>
    </div>
  );
}
