import { createMemo, createSignal } from 'solid-js';

import { builtWith, isDeadEnd } from '~/features/stack/techs';

import type { Accessor } from 'solid-js';
import type { Repository } from '~/content/repositories';

/** The technologies a visitor connected, and what they find. */
export interface Picks {
  readonly picked: Accessor<readonly string[]>;
  /** The projects that match, or none while nothing is picked. */
  readonly hits: Accessor<readonly Repository[]>;
  /** Whether a technology would leave no project at all. Such a one can't be picked. */
  readonly isDead: (name: string) => boolean;
  /** Picks a technology or drops it again. */
  readonly toggle: (name: string) => void;
  readonly clear: () => void;
}

export function createPicks(onPick: (names: readonly string[]) => void): Picks {
  const [picked, setPicked] = createSignal<readonly string[]>([]);
  const hits = createMemo(() => (picked().length ? builtWith(picked()) : []));
  const isDead = (name: string): boolean => isDeadEnd(picked(), name);

  return {
    picked,
    hits,
    isDead,
    toggle: name => {
      if (isDead(name)) return;

      const dropped = picked().includes(name);
      const next = dropped ? picked().filter(other => other !== name) : [...picked(), name];

      setPicked(next);

      if (!dropped) onPick(next);
    },
    clear: () => {
      setPicked([]);
    },
  };
}
