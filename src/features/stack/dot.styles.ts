import { css } from 'styled-system/css';

/**
 * Only as big as its two cells, with the name hanging off it. On phones the name is all there is: a leaning slab like the
 * outfits have, empty until it is picked.
 */
export const dot = css({
  position: {
    base: 'absolute',
    _small: 'relative',
  },
  zIndex: {
    _small: '0',
  },
  top: {
    base: 'var(--y)',
    _small: 'auto',
  },
  left: {
    base: 'var(--x)',
    _small: 'auto',
  },

  display: 'flex',
  alignItems: 'center',

  minHeight: '44px',

  paddingBlock: '0',
  paddingInline: {
    base: '0',
    _small: 'md',
  },

  background: 'none',

  border: '0',
  borderRadius: '50%',

  fontFamily: 'menu',
  fontSize: {
    base: 'md',
    _small: 'sm',
  },
  lineHeight: '1',
  whiteSpace: 'nowrap',

  transform: {
    base: 'translate(-50%, -50%)',
    _small: 'none',
  },

  cursor: {
    base: 'pointer',
    _disabled: 'not-allowed',
  },
  touchAction: {
    base: 'none',
    _small: 'manipulation',
  },
  pointerEvents: 'auto',

  _before: {
    content: '""',
    position: 'absolute',
    zIndex: '-1',
    inset: '0',

    display: {
      base: 'none',
      _small: 'block',
    },

    backgroundImage: 'linear-gradient({colors.accent}, {colors.accent})',
    backgroundSize: '0 100%',
    backgroundRepeat: 'no-repeat',

    // Not a border, because Chrome leaves a seam between one and the paint next to it.
    boxShadow: 'inset 0 0 0 2px {colors.ink}',

    transform: 'skewX(-14deg)',
    transition: {
      _moving: 'background-size 220ms {easings.out}',
    },
  },

  _disabled: {
    _before: {
      boxShadow: 'inset 0 0 0 2px {colors.rule}',
    },
  },

  _pressed: {
    _before: {
      backgroundSize: '100% 100%',

      boxShadow: 'none',
    },
  },
});

/** Where the outer cell ends on its way to the side, and how much higher or lower than the middle it is. */
const side = 'calc(50% + (13.750 * max(var(--across), -1 * var(--across)) + 13) * 0.273cqw + 10px)' as const;
const level = 'calc(50% + var(--down) * 3.750cqw)' as const;

const name = css.raw({
  'position': {
    base: 'absolute',
    _small: 'static',
  },

  // An edge in the colour of the page keeps names readable where the golden ring passes behind them.
  'WebkitTextStroke': {
    base: '6px {colors.paper}',
    _small: '0',
  },
  'paintOrder': 'stroke fill',

  'button:disabled > &': {
    color: 'muted',
  },

  'button[aria-pressed="true"] > &': {
    color: {
      base: 'accent',
      _small: 'accentInk',
    },
  },
});

/** The name of a dot, by where it goes. */
export const names = {
  right: css(name, {
    left: side,
    top: level,

    transform: {
      base: 'translateY(-50%)',
      _small: 'none',
    },
  }),

  left: css(name, {
    right: side,
    top: level,

    transform: {
      base: 'translateY(-50%)',
      _small: 'none',
    },
  }),

  under: css(name, {
    left: 'calc(50% + var(--across) * 5.200cqw)',
    top: 'calc(50% + (var(--down) * 13.750 + 13) * 0.273cqw + 8px)',

    transform: {
      base: 'translateX(-50%)',
      _small: 'none',
    },
  }),
};
