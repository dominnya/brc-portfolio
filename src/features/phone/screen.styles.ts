import { css } from 'styled-system/css';

export const screen = css({
  position: 'absolute',
  left: '14px',
  top: '38px',

  display: 'flex',
  flexDirection: 'column',

  width: '220px',
  height: '385px',

  background: 'screen.base',
  color: 'screen.ink',

  clipPath:
    'polygon(48px 0, 174px 0, 100% 24px, 100% calc(100% - 22px), 174px 100%, 46px 100%, 0 calc(100% - 22px), 0 28px)',

  fontFamily: 'menu',
});

export const status = css({
  'flex': 'none',
  'display': 'flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'gap': 'xs',

  'height': '34px',

  'background': 'screen.bar',

  'fontSize': '1rem',
  'lineHeight': '1',

  '& svg': {
    height: '14px',

    fill: 'currentColor',
  },

  '& > *': {
    _down: {
      visibility: {
        base: 'hidden',
        _small: 'visible',
      },
    },
  },
});

export const map = css({
  position: 'relative',

  flex: 'none',

  height: '122px',
  overflow: 'hidden',

  background: 'screen.base',

  borderBottomRightRadius: '16px',
  boxShadow: '0 0 0 20px {colors.screen.tab}',
  clipPath: 'inset(0 0 -20px 0)',

  _down: {
    visibility: 'hidden',
  },

  _after: {
    content: '""',
    position: 'absolute',
    inset: '0',

    background:
      'repeating-linear-gradient(transparent 0 3px, color-mix(in srgb, {colors.phone.line} 22%, transparent) 3px 4px)',
  },
});

/** What shows in the margin while the phone is tucked away. */
export const strip = css({
  position: 'absolute',
  right: '0',
  top: '0',

  visibility: 'hidden',

  width: '34px',
  height: '100%',

  background: 'screen.base',

  _down: {
    visibility: {
      base: 'visible',
      _small: 'hidden',
    },
  },
});
