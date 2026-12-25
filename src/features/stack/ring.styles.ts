import { css, cva } from 'styled-system/css';

import { needsJs, paintWindow } from '~/components/shared.styles';

export const ring = css(needsJs, {
  position: 'relative',
  containerType: 'inline-size',
  order: { _small: '1' },
  justifySelf: 'center',
  width: { base: 'min(100% - 290px, 480px)', _medium: 'min(100% - 330px, 460px)', _small: 'min(100%, 360px)' },
  aspectRatio: { base: '1', _small: 'auto' },
  marginTop: 'xl',
  marginInline: { base: '0', _small: 'auto' },
  marginBottom: { base: 'xl', _small: '0' },
  touchAction: { base: 'none', _small: 'auto' },
});

export const paint = css(paintWindow, {
  position: { base: 'absolute', _small: 'relative' },
  inset: { base: '0', _small: 'auto' },
  aspectRatio: { _small: '1' },
  borderRadius: '50%',
  boxShadow: '0 0 0 5px {colors.ink}',
});

/** Above the line you draw, with its own dark edge, so the name stays readable. */
export const word = css({
  'position': 'absolute',
  'zIndex': '2',
  'inset': '0',
  'display': 'grid',
  'placeItems': 'center',
  'fontFamily': 'display',
  'fontSize': 'min(6.5rem, 80cqw / var(--em))',
  'fontWeight': '900',
  'lineHeight': '1',
  'textTransform': 'uppercase',
  'color': 'liquid.5',
  'WebkitTextStroke': '9px {colors.liquid.1}',
  'paintOrder': 'stroke fill',
  'whiteSpace': 'nowrap',
  'transition': 'opacity 420ms ease',
  '&[data-faded]': { opacity: '0', transitionDuration: '200ms' },
});

export const lines = css({
  position: 'absolute',
  zIndex: '1',
  inset: '0',
  display: { _small: 'none' },
  width: '100%',
  height: '100%',
  overflow: 'visible',
  fill: 'none',
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
  pointerEvents: 'none',
});
export const under = css({ stroke: 'phone.line', strokeWidth: '3.6' });
export const over = css({ stroke: 'accent', strokeWidth: '1.9' });

export const dots = css({
  position: 'relative',
  zIndex: '3',
  display: { _small: 'flex' },
  flexWrap: { _small: 'wrap' },
  rowGap: { _small: '2xs' },
  columnGap: { _small: 'md' },
  height: '100%',
  marginTop: { _small: 'lg' },
});

export const dot = cva({
  base: {
    'position': { base: 'absolute', _small: 'static' },
    'top': 'var(--y)',
    'display': 'flex',
    'alignItems': 'center',
    'padding': '0',
    'background': 'none',
    'border': '0',
    'fontFamily': 'menu',
    'fontSize': { base: 'md', _small: 'sm' },
    'lineHeight': '1',
    'whiteSpace': 'nowrap',
    'cursor': 'pointer',
    'touchAction': 'none',
    '&[data-dead]': { color: 'muted' },
    '_pressed': { color: 'accent' },
  },
  variants: {
    label: {
      right: {
        left: 'var(--x)',
        gap: { base: 'sm', _small: '2xs' },
        height: '44px',
        margin: { base: '-22px 0 0 -22px', _small: '0' },
      },
      left: {
        right: 'calc(100% - var(--x))',
        flexDirection: { base: 'row-reverse', _small: 'row' },
        gap: { base: 'sm', _small: '2xs' },
        height: '44px',
        margin: { base: '-22px -22px 0 0', _small: '0' },
      },
      low: {
        left: 'var(--x)',
        flexDirection: { base: 'column', _small: 'row' },
        gap: { base: '3px', _small: '2xs' },
        margin: { base: '-22px 0 0', _small: '0' },
        transform: { base: 'translateX(-50%)', _small: 'none' },
      },
    },
  },
});

export const knob = css({
  'flex': 'none',
  'width': { base: '30px', _small: '20px' },
  'height': { base: '30px', _small: '20px' },
  'margin': '7px',
  'border': { base: '6px solid {colors.phone.line}', _small: '4px solid {colors.phone.line}' },
  'borderRadius': '50%',
  'background': 'liquid.5',
  'boxShadow': '0 0 0 3px {colors.liquid.5}',
  'transition': 'transform 260ms {easings.out}',
  'button[aria-pressed="true"] > &': { background: 'accent', boxShadow: '0 0 0 3px {colors.accent}' },
  'button:is(:hover, [aria-pressed="true"]):not(:active) > &': { transform: 'scale(1.2)' },
  'button:active > &': { transform: 'scale(0.95)' },
  'button[data-dead]:not(:hover, :active) > &': { transform: 'scale(0.55)' },
});

export const uses = css({ fontFamily: 'menu', fontSize: '0.8125rem', lineHeight: '1', color: 'muted' });
