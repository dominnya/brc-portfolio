import { For, useContext } from 'solid-js';

import { LiquidCanvas } from '~/components/LiquidCanvas';
import { spoken } from '~/components/shared.styles';
import * as styles from '~/features/outfits/outfits.styles';
import { StageContext } from '~/stage/stage';
import { OUTFIT_NAMES } from '~/theme/outfits';
import { onWindow } from '~/utils/dom';
import { patch } from '~/utils/patch';
import { capitalize } from '~/utils/text';

import type { JSX } from '@solidjs/web';
import type { OutfitName } from '~/theme/outfits';

/** The bit of marble on each slab. */
const SWATCHES: Record<OutfitName, { readonly zoom: number; readonly seed: number }> = {
  locker: { zoom: 0.34, seed: 1 },
  navi: { zoom: 0.3, seed: 2.2 },
  trip: { zoom: 0.4, seed: 3.1 },
  plaza: { zoom: 0.34, seed: 4.4 },
  railcar: { zoom: 0.26, seed: 5.3 },
  throwie: { zoom: 0.36, seed: 6.7 },
};

const TYPING = 'input:not([type=radio]), textarea, select';

const isTyping = ({ ctrlKey, metaKey, altKey, target }: KeyboardEvent): boolean =>
  ctrlKey || metaKey || altKey || (target instanceof Element && Boolean(target.closest(TYPING)));

/** The switcher: one slab per outfit, each in its own paint, and a button that freezes the liquid. */
export function Outfits(): JSX.Element {
  const { outfit, wear, frozen, toggleFreeze } = useContext(StageContext);

  onWindow('keydown', event => {
    const name = OUTFIT_NAMES[Number(event.key) - 1];

    if (!name || isTyping(event)) return;

    const radio = document.querySelector(`input[name="outfit"][value="${name}"]`)!;

    wear(name, patch(radio as HTMLInputElement, { checked: true }));
  });

  return (
    <aside class={styles.bar} aria-label="Look of the site">
      <p class={styles.outfitName} data-lettering aria-hidden="true">
        {capitalize(outfit())}
      </p>
      <fieldset class={styles.slabs}>
        <legend class={spoken}>Outfit (keys 1 to 6)</legend>
        <For each={OUTFIT_NAMES}>
          {(name, index) => (
            <label class={styles.slab} title={`${index() + 1} ${capitalize(name)}`}>
              <input
                class={styles.radio}
                type="radio"
                name="outfit"
                value={name}
                checked={outfit() === name}
                onChange={event => wear(name, event.currentTarget)}
              />
              <LiquidCanvas still marble={name} {...SWATCHES[name]} />
              <span class={spoken}>{capitalize(name)}</span>
            </label>
          )}
        </For>
      </fieldset>
      <button
        class={styles.freeze}
        type="button"
        aria-pressed={frozen() ? 'true' : 'false'}
        title="Freeze the liquid"
        onClick={toggleFreeze}>
        <span class={spoken}>Freeze the liquid</span>
        <i class={styles.freezeIcon} aria-hidden="true" />
      </button>
    </aside>
  );
}
