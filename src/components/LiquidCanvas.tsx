import { createEffect, omit, useContext } from 'solid-js';

import { StageContext } from '~/stage/stage';
import { createRef } from '~/utils/dom';

import type { JSX } from '@solidjs/web';
import type { ViewOptions } from '~/liquid/types';

interface LiquidCanvasProps extends ViewOptions {
  readonly onMark?: (mark: HTMLCanvasElement) => void;
}

/** A window onto the liquid. It fills its positioned parent and wraps the [data-lettering] next to it. */
export function LiquidCanvas(props: LiquidCanvasProps): JSX.Element {
  const { liquid } = useContext(StageContext);
  const [mark, setMark] = createRef<HTMLCanvasElement>();
  const options = omit(props, 'onMark');

  createEffect(
    () => ({ canvas: mark(), view: { ...options }, onMark: props.onMark }),
    ({ canvas, view, onMark }) => {
      if (!canvas) return undefined;
      onMark?.(canvas);
      return liquid.add(canvas, view);
    }
  );

  return <canvas ref={setMark} aria-hidden="true" />;
}
