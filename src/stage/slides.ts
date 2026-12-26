import { isTurning, RESTING, roll } from '~/stage/wheel';
import { whenMounted } from '~/utils/dom';
import { closest } from '~/utils/math';
import { media } from '~/utils/media';
import { patch } from '~/utils/patch';

import type { Roll } from '~/stage/wheel';

const topOf = (slide: Element): number => slide.getBoundingClientRect().top;

/** The slide to go to, or nothing when there is none that way or the current one goes on past the edge of the screen. */
function neighbour(slides: readonly Element[], delta: number): Element | undefined {
  const current = closest(slides, slide => Math.abs(topOf(slide)))!;
  const { top, bottom } = current.getBoundingClientRect();
  const hidden = delta > 0 ? bottom - innerHeight : -top;

  return hidden > 2 && current.clientHeight > innerHeight + 2
    ? undefined
    : slides[slides.indexOf(current) + Math.sign(delta)];
}

/**
 * Makes one notch of the mouse wheel turn one slide. Everything else is scroll-snap's work, but it takes a notch for a
 * small slip and pulls the page back. The browser does the scrolling, so there is nothing to run between turns.
 */
export const createSlides = (): ((page: Element) => void) =>
  whenMounted(page => {
    const stop = new AbortController();
    const slides = [...page.querySelectorAll('[data-slide]')];
    const wheel: { readonly roll: Roll } = { roll: RESTING };

    const turn = (event: WheelEvent): void => {
      const { deltaX, deltaY, ctrlKey, shiftKey, timeStamp } = event;
      const sideways = shiftKey || Math.abs(deltaX) > Math.abs(deltaY);

      if (!media.slides.matches || media.still.matches || ctrlKey || sideways || !deltaY) return;

      const turning = isTurning(wheel.roll, timeStamp);
      const next = turning ? undefined : neighbour(slides, deltaY);

      if (!turning && !next) return;

      event.preventDefault();
      patch(wheel, { roll: roll(wheel.roll, deltaY * (event.deltaMode ? 33 : 1), timeStamp) });

      if (wheel.roll.turnedAt === timeStamp) next?.scrollIntoView({ behavior: 'smooth' });
    };

    addEventListener('wheel', turn, { passive: false, signal: stop.signal });

    return () => stop.abort();
  });
