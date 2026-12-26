import { createSignal, onSettled } from 'solid-js';

import { PLACEHOLDER_TIME, TIME_ZONE } from '~/content/profile';

import type { Accessor } from 'solid-js';

const REFRESH = 10_000;

/** The time where I live. */
export function createClock(): Accessor<string> {
  const [time, setTime] = createSignal(PLACEHOLDER_TIME);

  onSettled(() => {
    const format = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: TIME_ZONE });

    const tick = (): void => {
      setTime(format.format(new Date()));
    };

    tick();

    const timer = setInterval(tick, REFRESH);

    return () => clearInterval(timer);
  });

  return time;
}
