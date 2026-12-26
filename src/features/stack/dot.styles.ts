import { css } from 'styled-system/css';

/** Only as big as its two cells. The name hangs off it. */
export const dot = css({
  position: {
    base: 'absolute',
    _small: 'static',
  },
  top: 'var(--y)',
  left: 'var(--x)',

  display: 'flex',
  alignItems: 'center',
  gap: {
    _small: '2xs',
  },

  minHeight: '44px',

  padding: '0',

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
  touchAction: 'none',
  pointerEvents: 'auto',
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
  'WebkitTextStroke': '6px {colors.paper}',
  'paintOrder': 'stroke fill',

  'button:disabled > &': {
    color: 'muted',
  },

  'button[aria-pressed="true"] > &': {
    color: 'accent',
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
