import { createSignal, onSettled } from 'solid-js';

import { spoken } from '~/components/shared.styles';
import { watchFlight } from '~/features/phone/flight/progress';
import * as styles from '~/features/phone/phone.styles';
import { PhoneScreen } from '~/features/phone/PhoneScreen';
import { PhoneShell } from '~/features/phone/PhoneShell';
import { watchCrossing } from '~/utils/dom';
import { followScroll } from '~/utils/follow-scroll';
import { media } from '~/utils/media';

import type { JSX } from '@solidjs/web';

type OnCross = (entry: IntersectionObserverEntry) => void;

/** Watches the hero come and go, and every section reach the middle of the screen. */
function watchSections(onHero: OnCross, onMiddle: OnCross): () => void {
  const sections = [...document.querySelectorAll('main > section')];

  const stops = [
    watchCrossing(sections[0]!, onHero, { threshold: 0.55 }),
    ...sections.map(section => watchCrossing(section, onMiddle, { rootMargin: '-45% 0px -50%' })),
  ];

  return () => stops.forEach(stop => stop());
}

/** The flip phone: the site navigation. */
export function Phone(): JSX.Element {
  const [up, setUp] = createSignal(true);
  const [current, setCurrent] = createSignal('home');
  const flight = followScroll(watchFlight, 0.08);

  // Up while the hero is on screen, tucked away for the rest of the page.
  const flip = ({ isIntersecting }: IntersectionObserverEntry): void => {
    if (!media.small.matches) setUp(isIntersecting);
  };

  const spy = ({ isIntersecting, target }: IntersectionObserverEntry): void => {
    if (isIntersecting) setCurrent(target.id);
  };

  onSettled(() => {
    setUp(!media.small.matches);

    return watchSections(flip, spy);
  });

  const closeOnEscape = (event: KeyboardEvent & { readonly currentTarget: HTMLElement }): void => {
    if (event.key !== 'Escape') return;

    setUp(false);
    event.currentTarget.querySelector('button')?.focus();
  };

  return (
    <nav class={styles.phone} id="phone" aria-label="Main" data-down={!up()} ref={flight.ref} onKeyDown={closeOnEscape}>
      <PhoneShell />
      <PhoneScreen current={current()} progress={flight.at()} onPick={() => setUp(false)} />
      <button
        class={styles.toggle}
        type="button"
        aria-expanded={up() ? 'true' : 'false'}
        aria-controls="phone"
        onClick={() => setUp(!up())}>
        <span class={spoken}>navi-menu</span>
        <span class={styles.peek} aria-hidden="true">
          menu
        </span>
      </button>
    </nav>
  );
}
