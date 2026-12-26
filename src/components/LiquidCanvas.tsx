import { createEffect, useContext } from 'solid-js';

import { StageContext } from '~/stage/stage';
import { createRef } from '~/utils/dom';

import type { JSX } from '@solidjs/web';
import type { ViewOptions } from '~/liquid/types';

/** A window onto the liquid. It fills its positioned parent and wraps the [data-lettering] next to it. */
export function LiquidCanvas(props: ViewOptions): JSX.Element {
  const { liquid } = useContext(StageContext);
  const [mark, setMark] = createRef<HTMLCanvasElement>();

  createEffect(
    () => ({ canvas: mark(), view: { ...props } }),
    ({ canvas, view }) => (canvas ? liquid.add(canvas, view) : undefined)
  );

  return <canvas ref={setMark} aria-hidden="true" />;
}
