import { createEffect, createSignal, flush, onSettled } from 'solid-js';

import { DEFAULT_OUTFIT, OUTFITS } from '~/theme/outfits';
import { media } from '~/utils/media';
import { patch } from '~/utils/patch';
import { growSplat } from '~/utils/splat';

import type { Accessor } from 'solid-js';
import type { Liquid } from '~/liquid/liquid';
import type { OutfitName } from '~/theme/outfits';

export const OUTFIT_KEY = 'outfit';

export interface Wardrobe {
  readonly outfit: Accessor<OutfitName>;
  /** Changes the outfit in a splat of the new one, growing out of the element that was picked. */
  readonly wear: (name: OutfitName, swatch: Element) => void;
}

/** Remembers the outfit. Private windows may refuse. */
const remember = (name: OutfitName): void => {
  try {
    localStorage.setItem(OUTFIT_KEY, name);
  } catch {}
};

/** Runs `change` behind a splat of paint. */
function splash(swatch: Element, change: () => void): void {
  const { left, top, width, height } = swatch.getBoundingClientRect();
  const [originX, originY] = [left + width / 2, top + height / 2];
  const reach = Math.hypot(Math.max(originX, innerWidth - originX), Math.max(originY, innerHeight - originY)) * 1.3;

  const options = {
    duration: 800,
    easing: 'cubic-bezier(0.5, 0, 0.2, 1)',
    pseudoElement: '::view-transition-new(root)',
  };

  document
    .startViewTransition(change)
    .ready.then(() => growSplat(document.documentElement, [originX, originY], reach, options))
    .catch(() => {});
}

export function createWardrobe(liquid: Liquid): Wardrobe {
  const [outfit, setOutfit] = createSignal<OutfitName>(DEFAULT_OUTFIT);

  // The script in the <head> has already dressed the page.
  onSettled(() => {
    setOutfit(document.documentElement.dataset.theme as OutfitName);
  });

  createEffect(
    outfit,
    name => {
      patch(document.documentElement.dataset, { theme: name });
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', OUTFITS[name].page.paper);
      liquid.wear(name);
    },
    { defer: true }
  );

  return {
    outfit,
    wear: (name, swatch) => {
      remember(name);

      const change = (): void => {
        setOutfit(name);
        flush();
      };

      // Without a GPU, animating a picture of the whole page is too slow to be worth it.
      const plain = !('startViewTransition' in document) || media.still.matches || liquid.isSoftware();

      if (plain) {
        change();

        return;
      }

      splash(swatch, change);
    },
  };
}
