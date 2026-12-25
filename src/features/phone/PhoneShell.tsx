import * as styles from '~/features/phone/phone.styles';

import type { JSX } from '@solidjs/web';

const OUTLINE = 'M78 3H232L284 32H306V548L250 576H60L4 548V32H26Z';

/** The body of the phone, around the working navigation. */
export function PhoneShell(): JSX.Element {
  return (
    <svg class={styles.shell} viewBox="0 0 310 580" aria-hidden="true">
      <defs>
        <clipPath id="shell">
          <path d={OUTLINE} />
        </clipPath>
      </defs>
      <g clip-path="url(#shell)">
        <path class={styles.shellFill} d="M0 0H310V580H0Z" />
        <path class={styles.stripeFill} d="M233 0H263V580H233Z" />
        <path class={styles.lineStroke} d="M233 0V580M263 0V580" />
      </g>
      <path class={styles.outline} d={OUTLINE} />
      <path class={styles.lineStroke} d="M110 16H196V25H110ZM74 15H82V25H74Z" />
      <path class={styles.lineFill} d="M14 80L77 43H236L296 75V504L237 533H73L14 504Z" />
    </svg>
  );
}
