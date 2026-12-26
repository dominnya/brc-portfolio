import { css } from 'styled-system/css';

/** A skewed bar, so its posts stay upright. */
export const rail = css({
  'position': 'absolute',
  'left': '0',
  'bottom': 'var(--lift)',

  'width': '100%',
  'height': '18px',

  'background': 'accentInk',

  'transform': 'translateY(calc(var(--drop) * -1)) skewY(atan(var(--slope)))',
  'transformOrigin': '0 0',

  'li:nth-child(even) > &': {
    transform: 'skewY(atan(var(--slope) * -1))',
  },

  '_after': {
    content: '""',
    position: 'absolute',
    insetInline: '0',
    top: '100%',

    height: '34px',

    background:
      'repeating-linear-gradient(90deg, transparent 0 7cqw, {colors.accentInk} 7cqw calc(7cqw + 9px), transparent calc(7cqw + 9px) 16cqw)',
  },
});

/** The thin line inside lights up behind the spark. */
export const heat = css({
  'position': 'absolute',
  'insetInline': '0',
  'insetBlock': '6px',

  'background': 'accent',

  'transformOrigin': '0 50%',

  'li:nth-child(even) > * > &': {
    transformOrigin: '100% 50%',
  },
});

export const spark = css({
  position: 'absolute',
  zIndex: '2',
  left: '-44px',
  bottom: 'calc(var(--drop) + var(--lift) - 35px)',

  display: {
    _noJs: 'none',
  },

  width: '88px',
  height: '88px',

  background: 'accentInk',

  clipPath:
    'polygon(50% 0, 58% 32%, 85% 15%, 68% 42%, 100% 50%, 68% 58%, 85% 85%, 58% 68%, 50% 100%, 42% 68%, 15% 85%, 32% 58%, 0 50%, 32% 42%, 15% 15%, 42% 32%)',

  transform: 'translate(-70px, 0)',
});

export const sparkCore = css({
  position: 'absolute',
  inset: '15px',

  background: 'accent',

  clipPath: 'inherit',
});
