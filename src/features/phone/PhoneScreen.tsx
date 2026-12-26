import { For, Show } from 'solid-js';

import { NAVIGATION } from '~/content/navigation';
import { FlightMap } from '~/features/phone/flight/FlightMap';
import * as menu from '~/features/phone/menu.styles';
import * as styles from '~/features/phone/screen.styles';
import { createClock } from '~/utils/clock';

import type { JSX } from '@solidjs/web';

interface PhoneScreenProps {
  /** The section on screen. */
  readonly current: string;
  /** The share of the flight that is behind. */
  readonly progress: number;
  readonly onPick: () => void;
}

const StatusBar = (): JSX.Element => {
  const time = createClock();

  return (
    <div class={styles.status}>
      <svg viewBox="0 0 40 20" aria-hidden="true">
        <path d="M2 17L16 3V17Z" />
        <path d="M22 6L38 6L30 17Z" />
      </svg>
      <span>{time()}</span>
      <svg viewBox="0 0 26 20" aria-hidden="true">
        <path d="M2 5H20V8H23V12H20V15H2Z" />
      </svg>
    </div>
  );
};

const MenuTab = (): JSX.Element => (
  <div class={menu.tab} data-lettering>
    <svg viewBox="0 0 219 36" preserveAspectRatio="none" aria-hidden="true">
      <path class={menu.tabFill} d="M0 0H219V36H0Z" />
      <path class={menu.barFill} d="M0 36V24H30C56 24 54 4 78 4H219V36Z" />
      <path class={menu.markFill} d="M18 12L28 5V19Z" />
    </svg>
    <span class={menu.tabLabel}>navi-menu</span>
  </div>
);

/** What the phone shows: the time, the flight and the menu. */
export function PhoneScreen(props: PhoneScreenProps): JSX.Element {
  return (
    <div class={styles.screen}>
      <StatusBar />
      <div class={styles.map} aria-hidden="true">
        <FlightMap kind="window" progress={props.progress} />
      </div>
      <MenuTab />
      <ul class={menu.list}>
        <For each={NAVIGATION}>
          {({ id, icon, badge }) => (
            <li>
              <a
                class={menu.row}
                href={`#${id}`}
                aria-current={props.current === id ? 'true' : undefined}
                onClick={() => props.onPick()}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={icon} />
                </svg>
                {id}
                <Show when={badge}>
                  {count => (
                    <span class={menu.badge} aria-label={count().label}>
                      {count().count}
                    </span>
                  )}
                </Show>
              </a>
            </li>
          )}
        </For>
      </ul>
      <FlightMap class={styles.strip} kind="strip" progress={props.progress} />
    </div>
  );
}
