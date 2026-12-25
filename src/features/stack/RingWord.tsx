import { createEffect, createSignal, flush, useContext } from 'solid-js';

import { LiquidCanvas } from '~/components/LiquidCanvas';
import { REPOSITORIES } from '~/content/repositories';
import * as styles from '~/features/stack/ring.styles';
import { StageContext } from '~/stage/stage';
import { media } from '~/utils/media';
import { patch } from '~/utils/patch';
import { pause } from '~/utils/time';

import type { JSX } from '@solidjs/web';

/** The word in the circle, and its width in ems, which sets its size. */
interface Word {
  readonly text: string;
  readonly em: number;
}

/** How long the letters take to fade, and the paint to melt far enough for the next ones. In ms. */
const FADE = 200;
const MELT = 560;

const NARROWEST = 3;

/** The width of a word in ems, so any project name can be sized to fit the circle. */
const measureEms = (text: string, element: Element): number => {
  const ruler = Object.assign(document.createElement('canvas').getContext('2d')!, {
    font: `900 100px ${getComputedStyle(element).fontFamily}`,
  });
  return Math.max(NARROWEST, Number((ruler.measureText(text.toUpperCase()).width / 100).toFixed(2)));
};

/** The first match, in paint. The letters fade, the paint melts from one name to the next, the new letters settle in. */
export function RingWord(props: { readonly text: string }): JSX.Element {
  const { liquid } = useContext(StageContext);
  const [word, setWord] = createSignal<Word>({ text: 'Pick', em: 3.19 });
  const [faded, setFaded] = createSignal(false);
  const paint: { readonly mark?: HTMLCanvasElement } = {};

  const melt = async (text: string, signal: AbortSignal): Promise<void> => {
    const [canvas, still] = [paint.mark!, media.still.matches];
    setFaded(true);
    await pause(still ? 0 : FADE);
    if (signal.aborted) return;
    liquid.morph(canvas, (REPOSITORIES.findIndex(({ name }) => name === text) + 1) % 3, () => {
      setWord({ text, em: measureEms(text, canvas.parentElement!.querySelector('p')!) });
      flush();
    });
    await pause(still ? 0 : MELT);
    if (!signal.aborted) setFaded(false);
  };

  createEffect(
    () => props.text,
    text => {
      const stop = new AbortController();
      void melt(text, stop.signal);
      return () => stop.abort();
    },
    { defer: true }
  );

  return (
    <div class={styles.paint}>
      <LiquidCanvas zoom={0.8} seed={3.7} onMark={mark => patch(paint, { mark })} />
      <p class={styles.word} style={{ '--em': word().em }} data-faded={faded()} data-lettering aria-hidden="true">
        <span>{word().text}</span>
      </p>
    </div>
  );
}
