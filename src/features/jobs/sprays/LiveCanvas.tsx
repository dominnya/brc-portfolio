import { createEffect, createMemo, createSignal, useContext } from 'solid-js';

import * as styles from '~/features/jobs/sprays/spray.styles';
import { stagePiece } from '~/features/jobs/sprays/stage-piece';
import { StageContext } from '~/stage/stage';
import { createRef } from '~/utils/dom';

import type { JSX } from '@solidjs/web';
import type { LivePiece } from '~/features/jobs/sprays/live-piece';
import type { Point } from '~/utils/math';

interface LiveCanvasProps<State> {
  /** Makes the piece. Only ever called in the browser. */
  readonly create: () => LivePiece<State>;
  readonly size: Point;
  /** How far its parts leave their box, as a share of it. If they do, the picture underneath has to go. */
  readonly bleed: number;
  readonly running: boolean;
  readonly still: boolean;
  /** It has been on the wall all along, so nothing about it is new. */
  readonly old: boolean;
}

/** How old a piece is that was never sprayed on, in seconds. Long past any entrance. */
const SETTLED = 9;

/** Brings a piece to life while it is running. */
export function LiveCanvas<State>(props: LiveCanvasProps<State>): JSX.Element {
  const { liquid } = useContext(StageContext);
  const [canvas, setCanvas] = createRef<HTMLCanvasElement>();
  const [live, setLive] = createSignal(false);

  const stage = createMemo(() => {
    const element = canvas();

    if (!element) return null;

    const { create, size, bleed, old } = props;

    return stagePiece({
      canvas: element,
      piece: create(),
      size,
      bleed,
      age: old ? SETTLED : 0,
      isSoftware: liquid.isSoftware,
    });
  });

  createEffect(
    () => (props.running ? stage() : null),
    running => {
      if (!running) return undefined;

      setLive(true);

      return running.play();
    }
  );

  return (
    <canvas
      class={styles.canvas}
      style={{ '--bleed': props.bleed }}
      data-live={live() && props.bleed > 0 && !props.still}
      ref={setCanvas}
    />
  );
}
