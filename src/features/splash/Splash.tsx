import { WARNING } from '~/content/warning';
import { SHOW } from '~/features/splash/showing';

import type { JSX } from '@solidjs/web';

/** The epilepsy warning. It comes first in the page and needs nothing else from it, so it's up before the rest has loaded. */
export function Splash(): JSX.Element {
  return (
    <dialog id="splash" role="alertdialog" aria-labelledby="splash-title" aria-describedby="splash-text">
      <div>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
          <path stroke-linejoin="round" d="M12 3 22.500 21H1.500Z" />
          <path stroke-linecap="round" d="M12 9.500v5.500M12 18v.010" />
        </svg>
        <p id="splash-title">{WARNING.title}</p>
        <p id="splash-text">{WARNING.text}</p>
      </div>
      <script innerHTML={SHOW} />
    </dialog>
  );
}
