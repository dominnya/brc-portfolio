import { css } from 'styled-system/css';

const wheel = 'radial-gradient(circle at 50% 0, {colors.ink} 19px, transparent 19.5px)';

export const car = css({ '--car': 'min(86cqw, 940px)', 'flex': '0 0 var(--car)', 'scrollSnapAlign': 'start' });

/** The first and the last car have a rounded nose. */
export const body = css({
  'position': 'relative',
  'height': { base: 'clamp(440px, 62svh, 560px)', _small: '470px' },
  'overflow': 'hidden',
  'background': 'liquid.1',
  'borderRadius': { base: '28px 28px 8px 8px', _small: '24px 24px 8px 8px' },
  'li:first-child > &': { borderTopLeftRadius: { base: '110px', _small: '24px' } },
  'li:last-child > &': { borderTopRightRadius: { base: '110px', _small: '24px' } },
});

/** The name. Short ones stand next to the window instead of above it. */
export const piece = css({
  'position': 'absolute',
  'insetInline': '0',
  'top': { base: '40px', _small: '28px' },
  'paddingInline': { base: 'xl', _small: '20px' },
  'fontWeight': '900',
  'fontSize': {
    base: 'min((var(--car) - 100px) / var(--em), 6.75rem)',
    _small: 'min((var(--car) - 64px) / var(--em-part), 5.5rem)',
  },
  'textAlign': 'center',
  'textTransform': 'uppercase',
  'color': 'liquid.5',
  'whiteSpace': 'nowrap',
  '[data-side] > &': {
    top: { base: '0', _small: '28px' },
    right: { base: '44%', _small: '0' },
    bottom: { base: '50px', _small: 'auto' },
    display: { base: 'grid', _small: 'block' },
    placeItems: 'center',
    fontSize: {
      base: 'min(var(--car) * 0.47 / var(--em), 10rem)',
      _small: 'min((var(--car) - 64px) / var(--em-part), 5.5rem)',
    },
  },
  '[data-side][data-flipped] > &': { right: '0', left: { base: '44%', _small: '0' } },
});

export const part = css({ display: { _small: 'block' } });

export const pane = css({
  'position': 'absolute',
  'right': { base: '36px', _small: '24px' },
  'bottom': { base: '80px', _small: '74px' },
  'left': { _small: '24px' },
  'width': { base: '40%', _small: 'auto' },
  'aspectRatio': '16 / 10',
  'overflow': 'hidden',
  'background': 'phone.line',
  'border': '7px solid {colors.phone.line}',
  'borderRadius': '18px',
  'boxShadow': '0 0 0 5px {colors.liquid.5}',
  'pointerEvents': 'none',
  'userSelect': 'none',
  '[data-flipped] > &': { right: { base: 'auto', _small: '24px' }, left: { base: '36px', _small: '24px' } },
  '[data-side] > &': {
    bottom: { base: 'calc(50% + 25px)', _small: '74px' },
    width: { base: '41%', _small: 'auto' },
    transform: { base: 'translateY(50%)', _small: 'none' },
  },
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
  paddingLeft: 'md',
  color: 'screen.ink',
  fontFamily: 'code',
  fontSize: 'clamp(0.875rem, 1.35cqw, 1.125rem)',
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
    marginInline: '-2.5%',
    objectFit: 'cover',
    objectPosition: '50% 0',
  },
  '& img:nth-child(3)': { width: '34%', zIndex: '1' },
});

export const sign = css({
  position: 'absolute',
  insetInline: '0',
  bottom: '0',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: 'md',
  height: '50px',
  paddingInline: { base: '36px', _small: '20px' },
  background: 'phone.line',
  color: 'screen.ink',
  fontFamily: 'menu',
  fontSize: 'sm',
  lineHeight: '1',
  whiteSpace: 'nowrap',
});

export const since = css({ display: { _small: 'none' } });

export const platform = css({
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr) auto', _small: 'minmax(0, 1fr)' },
  columnGap: 'xl',
  // Wheels and rail. Wider than the car, so the rail runs on across the gap.
  _before: {
    content: '""',
    gridColumn: '1 / -1',
    display: 'block',
    height: '26px',
    marginRight: 'calc({spacing.lg} * -1)',
    borderBottom: '6px solid {colors.ink}',
    backgroundImage: `${wheel}, ${wheel}, ${wheel}, ${wheel}`,
    backgroundPosition: '60px 0, 112px 0, calc(100% - 136px) 0, calc(100% - 84px) 0',
    backgroundSize: '44px 20px',
    backgroundRepeat: 'no-repeat',
  },
});

export const about = css({ maxWidth: '46ch', marginTop: 'lg', fontSize: 'lg', lineHeight: '1.45' });
