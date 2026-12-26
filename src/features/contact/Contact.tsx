import { For } from 'solid-js';

import { CONTACTS } from '~/content/profile';
import * as styles from '~/features/contact/contact.styles';
import { createClock } from '~/utils/clock';

import type { JSX } from '@solidjs/web';

export function Contact(): JSX.Element {
  const time = createClock();

  return (
    <section class={styles.contact} id="contact" aria-labelledby="contact-title" data-slide>
      <div class={styles.tab}>
        <svg viewBox="0 0 640 96" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 96V0H380C480 0 470 75.5 570 75.5H640V96Z" />
        </svg>
        <h2 class={styles.title} id="contact-title">
          DM me
        </h2>
        <p class={styles.clock}>
          It’s <span>{time()}</span> in Tbilisi
        </p>
      </div>
      <ul class={styles.list}>
        <For each={CONTACTS}>
          {({ label, handle, href }) => (
            <li>
              <a class={styles.row} href={href}>
                <span class={styles.label}>{label}</span>
                <span class={styles.handle}>{handle}</span>
              </a>
            </li>
          )}
        </For>
      </ul>
    </section>
  );
}

export function Footer(): JSX.Element {
  return (
    <footer class={styles.footer}>
      <p>
        © Kamil S.
        <br />
        Inspired with love from Bomb Rush Cyberfunk.
      </p>
    </footer>
  );
}
