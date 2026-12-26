import { css } from 'styled-system/css';

/** The flip phone: up over the hero, tucked into the left margin for the rest of the page. */
export const phone = css({
  '--peek': 'clamp(34px, {spacing.gutter} - 6px, 46px)',

  'position': 'fixed',
  'zIndex': '40',
  'left': 'gutter',
  'bottom': '12px',

  'width': 'phone',
  'height': '464px',

  'transformOrigin': '0 100%',
  'transition': 'transform 520ms {easings.out}',

  '_tucked': {
    transform: {
      base: 'translateX(calc(var(--peek) - {spacing.gutter} - {sizes.phone}))',
      _small: 'translateY(272px) scale(0.66)',
    },

    _hover: {
      transform: {
        base: 'translateX(calc(var(--peek) + 16px - {spacing.gutter} - {sizes.phone}))',
        _small: 'translateY(272px) scale(0.66)',
      },
    },
  },
});

export const toggle = css({
  position: 'absolute',
  insetInline: '0',
  top: '0',

  display: {
    _noJs: 'none',
  },

  height: {
    base: '38px',
    _down: '100%',
  },

  background: 'none',

  border: '0',

  cursor: 'pointer',

  _focusVisible: {
    outlineOffset: '0',
  },
});

export const peek = css({
  position: 'absolute',
  right: '17px',
  top: '50%',

  display: {
    base: 'none',
    _down: {
      base: 'block',
      _small: 'none',
    },
  },

  color: 'screen.ink',
  WebkitTextStroke: '4px {colors.phone.line}',
  paintOrder: 'stroke fill',

  fontFamily: 'menu',
  fontSize: '0.8125rem',
  lineHeight: '1',
  writingMode: 'vertical-rl',

  transform: 'translateY(-50%)',
});
