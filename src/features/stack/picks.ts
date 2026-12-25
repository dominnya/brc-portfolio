import { createMemo, createSignal } from 'solid-js';

import { builtWith } from '~/features/stack/techs';

import type { Accessor } from 'solid-js';
import type { Repository } from '~/content/repositories';

/** The technologies a visitor connected, and what they find. */
export interface Picks {
  readonly picked: Accessor<readonly string[]>;
  /** The projects that match, or none while nothing is picked. */
  readonly hits: Accessor<readonly Repository[]>;
  /** Picks a technology or drops it again. */
  readonly toggle: (name: string) => void;
  readonly clear: () => void;
}

export function createPicks(onPick: (names: readonly string[]) => void): Picks {
  const [picked, setPicked] = createSignal<readonly string[]>([]);
  const hits = createMemo(() => (picked().length ? builtWith(picked()) : []));
  return {
    picked,
    hits,
    toggle: name => {
      const dropped = picked().includes(name);
      const next = dropped ? picked().filter(other => other !== name) : [...picked(), name];
      setPicked(next);
      if (!dropped) onPick(next);
    },
    clear: () => void setPicked([]),
  };
}
