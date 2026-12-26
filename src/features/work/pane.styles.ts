import { css } from 'styled-system/css';

/** The window, with tinted glass. All cars have it in the same place, like a real train. */
export const pane = css({
  'position': 'absolute',
  'right': {
    base: 'calc(36 * var(--unit))',
    _small: '24px',
  },
  'bottom': {
    base: 'calc(116 * var(--unit))',
    _small: '88px',
  },
  'left': {
    _small: '24px',
  },

  'width': {
    base: 'calc(370 * var(--unit))',
    _small: 'auto',
  },
  'aspectRatio': '370 / 246',

  'padding': {
    base: 'calc(20 * var(--unit))',
    _small: '14px',
  },

  'background':
    'content-box linear-gradient(105deg, {colors.train.glass} 24%, {colors.train.glint} 24% 34%, {colors.train.glass} 34% 39%, {colors.train.glint} 39% 43%, {colors.train.glass} 43%)',

  'pointerEvents': 'none',
  'userSelect': 'none',

  '[data-flipped] &': {
    right: {
      base: 'auto',
      _small: '24px',
    },
    left: {
      base: 'calc(36 * var(--unit))',
      _small: '24px',
    },
  },
});

export const frame = css({
  position: 'absolute',
  inset: '0',

  width: '100%',
  height: '100%',
});

export const shot = css({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  objectPosition: '50% 0',
});

export const code = css({
  display: 'grid',
  alignItems: 'center',

  width: '100%',
  height: '100%',

  paddingLeft: {
    base: 'md',
    _small: 'sm',
  },

  color: 'screen.ink',

  fontFamily: 'code',
  fontSize: {
    base: 'calc(18 * var(--unit))',
    _small: 'min(0.875rem, 39 * var(--unit))',
  },
  lineHeight: '1.65',
});

export const ranks = css({
  'display': 'flex',
  'alignItems': 'center',
  'justifyContent': 'center',

  'width': '100%',
  'height': '100%',

  '& img': {
    width: '24%',
    height: 'auto',
    objectFit: 'cover',
    objectPosition: '50% 0',

    marginInline: '-2.5%',
  },

  '& img:nth-child(3)': {
    zIndex: '1',

    width: '34%',
  },
});
