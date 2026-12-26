import { createContext, createSignal, onSettled } from 'solid-js';

import { createLiquid } from '~/liquid/liquid';
import { createCombo } from '~/stage/combo';
import { createWardrobe } from '~/stage/wardrobe';

import type { Accessor } from 'solid-js';
import type { Liquid } from '~/liquid/liquid';
import type { ComboState } from '~/stage/combo';
import type { Wardrobe } from '~/stage/wardrobe';
import type { OutfitName } from '~/theme/outfits';

/** What the whole page shares: the liquid, the outfit and the combo. */
export interface Stage extends ComboState, Wardrobe {
  readonly liquid: Liquid;
  /** Everything that moves on its own holds still. */
  readonly frozen: Accessor<boolean>;
  readonly toggleFreeze: () => void;
}

export const StageContext = createContext<Stage>();

export function createStage(): Stage {
  const [frozen, setFrozen] = createSignal(false);
  const liquid = createLiquid(() => setFrozen(true));
  const { combo, trick, dropCombo } = createCombo();
  const { outfit, wear } = createWardrobe(liquid);

  onSettled(() => liquid.start(document.documentElement.dataset.theme as OutfitName));

  return {
    liquid,
    frozen,
    combo,
    trick,
    dropCombo,
    outfit,
    toggleFreeze: () => {
      const on = !frozen();

      setFrozen(on);
      liquid.freeze(on);
      trick(on ? 'freeze' : 'thaw');
    },
    wear: (name, swatch) => {
      if (name === outfit()) return;

      trick(`${name} swap`);
      wear(name, swatch);
    },
  };
}
