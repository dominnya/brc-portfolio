import { css } from 'styled-system/css';

/** A wall with one piece per company, and a rail switching back below them. */
export const jobs = css({
  '--slope': '0.09',
  '--drop': 'calc(100cqw * var(--slope))',
  '--side': 'max({spacing.gutter}, (100cqw - {sizes.wrap}) / 2)',
  '--colors-focus': '{colors.accentInk}',
  'position': 'relative',
  'paddingTop': { base: '3xl', _small: '2xl' },
  'paddingBottom': '3xl',
  'background': 'accent',
  'color': 'accentInk',
  'overflow': 'clip',
});

export const title = css({
  position: 'relative',
  zIndex: '1',
  width: 'fit-content',
  marginLeft: { base: 'auto', _small: 'var(--side)' },
  marginRight: { base: 'var(--side)', _small: 'auto' },
});

/** Every other job is mirrored. */
export const job = css({
  'position': 'relative',
  'display': 'grid',
  'gridTemplateColumns': { base: 'minmax(0, 1.62fr) minmax(0, 1fr)', _small: 'minmax(0, 1fr)' },
  'alignItems': 'end',
  'columnGap': 'xl',
  'rowGap': { _small: 'xl' },
  'marginTop': { _small: 'xl' },
  'paddingInline': 'var(--side)',
  'paddingBottom': { base: '2xl', _small: 'calc(var(--drop) + {spacing.xl})' },
  '&:nth-child(even)': {
    gridTemplateColumns: { base: 'minmax(0, 1fr) minmax(0, 1.62fr)', _small: 'minmax(0, 1fr)' },
    marginTop: 'xl',
  },
  '&:nth-child(3)': { marginTop: { base: '2xl', _small: 'xl' } },
});

export const text = css({
  'position': 'relative',
  'zIndex': '1',
  'marginBottom': { base: 'calc(var(--drop) * 0.3)', _small: '0' },
  'li:nth-child(1) > &': { marginTop: 'xl' },
  'li:nth-child(even) > &': { alignSelf: 'center' },
});

export const company = css({ fontSize: 'calc({fontSizes.section} * 0.5)' });
export const when = css({ marginTop: 'sm', fontFamily: 'body', fontSize: 'lg', lineHeight: '1.35' });
export const details = css({ marginTop: 'md' });
export const duty = css({ paddingBlock: 'xs', borderTop: '2px solid {colors.accentInk}', lineHeight: '1.4' });
export const tools = css({ marginTop: 'md', fontWeight: '600' });

/** A skewed bar, so its posts stay upright. */
export const rail = css({
  'position': 'absolute',
  'left': '0',
  'bottom': '0',
  'width': '100%',
  'height': '18px',
  'background': 'accentInk',
  'transform': 'translateY(calc(var(--drop) * -1)) skewY(atan(var(--slope)))',
  'transformOrigin': '0 0',
  'li:nth-child(even) > &': { transform: 'skewY(atan(var(--slope) * -1))' },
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
  'li:nth-child(even) > * > &': { transformOrigin: '100% 50%' },
});

export const spark = css({
  position: 'absolute',
  zIndex: '2',
  left: '-44px',
  bottom: 'calc(var(--drop) - 35px)',
  display: { _noJs: 'none' },
  width: '88px',
  height: '88px',
  background: 'accentInk',
  transform: 'translate(-70px, 0)',
  clipPath:
    'polygon(50% 0, 58% 32%, 85% 15%, 68% 42%, 100% 50%, 68% 58%, 85% 85%, 58% 68%, 50% 100%, 42% 68%, 15% 85%, 32% 58%, 0 50%, 32% 42%, 15% 15%, 42% 32%)',
});
export const sparkCore = css({ position: 'absolute', inset: '15px', background: 'accent', clipPath: 'inherit' });
