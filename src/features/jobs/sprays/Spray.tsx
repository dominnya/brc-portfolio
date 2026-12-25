import { createSignal, Match, Show, Switch, useContext } from 'solid-js';

import { LiquidCanvas } from '~/components/LiquidCanvas';
import { createBlocks } from '~/features/jobs/sprays/blocks';
import { createEcho } from '~/features/jobs/sprays/echo';
import { createEntrance } from '~/features/jobs/sprays/entrance';
import { LiveCanvas } from '~/features/jobs/sprays/LiveCanvas';
import { PICTURES, SHAPES } from '~/features/jobs/sprays/shapes';
import * as styles from '~/features/jobs/sprays/spray.styles';
import { StageContext } from '~/stage/stage';
import { watchCrossing, whenMounted } from '~/utils/dom';
import { createStill } from '~/utils/media';

import type { JSX } from '@solidjs/web';
import type { SprayName } from '~/features/jobs/sprays/shapes';

interface SprayProps {
  readonly name: SprayName;
  readonly fromRight: boolean;
}

/** The liquid inside the letters of the slab, with their shine on top. */
const Slab = (): JSX.Element => (
  <>
    <div class={styles.slabPaint}>
      <LiquidCanvas marble="gratio" zoom={0.55} seed={1.3} />
    </div>
    <svg class={styles.slabShine} viewBox={`0 0 ${SHAPES.gratio.size.join(' ')}`}>
      <path d={SHAPES.gratio.shine} />
    </svg>
  </>
);

/** One piece on the wall. A plain picture first, so it is there without scripts, and alive while it is on screen. */
export function Spray(props: SprayProps): JSX.Element {
  const { frozen } = useContext(StageContext);
  const still = createStill();
  const [seen, setSeen] = createSignal(false);
  const { ref, phase, old } = createEntrance(() => props.fromRight);
  const watch = whenMounted(wall =>
    watchCrossing(wall, entry => setSeen(entry.isIntersecting), { rootMargin: '80px' })
  );

  const size = (): readonly [number, number] => SHAPES[props.name].size;
  const blank = (): boolean => phase() === 'blank' && !still();
  const running = (): boolean => seen() && phase() !== 'blank' && !frozen() && !still();

  return (
    <div class={styles.spray} style={{ 'aspect-ratio': size().join(' / ') }} ref={[ref, watch]}>
      <Show when={phase() === 'arriving'}>
        <img class={styles.coat} src={PICTURES[props.name]} alt="" />
      </Show>
      <div class={styles.layer} data-blank={blank()}>
        <img class={styles.picture} src={PICTURES[props.name]} width={size()[0]} height={size()[1]} alt="" />
        <Switch>
          <Match when={props.name === 'gratio'}>
            <Slab />
          </Match>
          <Match when={props.name === 'school21'}>
            <LiveCanvas
              create={() => createBlocks(SHAPES.school21)}
              size={SHAPES.school21.size}
              bleed={0.1}
              running={running()}
              still={still()}
              old={old()}
            />
          </Match>
          <Match when={props.name === 'danbot'}>
            <LiveCanvas
              create={() => createEcho(SHAPES.danbot)}
              size={SHAPES.danbot.size}
              bleed={0}
              running={running()}
              still={still()}
              old={old()}
            />
          </Match>
        </Switch>
      </div>
    </div>
  );
}
