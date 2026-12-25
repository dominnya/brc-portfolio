import { createSignal } from 'solid-js';

import type { Accessor } from 'solid-js';

/** What the visitor poked last, and how many things in a row. */
export interface Combo {
  readonly name: string;
  readonly count: number;
  readonly live: boolean;
}

export interface ComboState {
  readonly combo: Accessor<Combo>;
  readonly trick: (name: string) => void;
  /** Ends the combo. Its text stays, because the meter is still sliding away. */
  readonly dropCombo: () => void;
}

export function createCombo(): ComboState {
  const [combo, setCombo] = createSignal<Combo>({ name: '', count: 0, live: false });
  return {
    combo,
    trick: name => void setCombo(last => ({ name, count: last.live ? last.count + 1 : 1, live: true })),
    dropCombo: () => void setCombo(last => ({ ...last, live: false })),
  };
}
