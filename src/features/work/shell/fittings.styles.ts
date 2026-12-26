import { css } from 'styled-system/css';

const part = {
  position: 'absolute',

  pointerEvents: 'none',
} as const;

/** Sliding doors, a service hatch and a grille. There is no room for them on phones. */
export const doors = css({
  ...part,

  'bottom': 'calc(18 * var(--unit))',
  'left': 'calc(96 * var(--unit))',

  'width': 'calc(320 * var(--unit))',

  '_small': {
    display: 'none',
  },

  '[data-flipped] &': {
    left: 'auto',
    right: 'calc(96 * var(--unit))',
  },
});

export const hatch = css({
  ...part,

  'bottom': 'calc(116 * var(--unit))',
  'left': 'calc(64 * var(--unit))',

  'width': 'calc(190 * var(--unit))',

  '_small': {
    display: 'none',
  },

  '[data-flipped] &': {
    left: 'auto',
    right: 'calc(64 * var(--unit))',
  },
});

export const grille = css({
  ...part,

  'top': 'calc(56 * var(--unit))',
  'right': 'calc(36 * var(--unit))',

  'width': 'calc(370 * var(--unit))',

  '_small': {
    display: 'none',
  },

  '[data-flipped] &': {
    right: 'auto',
    left: 'calc(36 * var(--unit))',
  },
});
