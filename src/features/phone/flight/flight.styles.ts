import { css } from 'styled-system/css';

const inked = {
  stroke: 'phone.line',
  strokeLinejoin: 'round',
  paintOrder: 'stroke fill',
} as const;

const route = {
  fill: 'none',
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
} as const;

export const land = css({ fill: 'color-mix(in srgb, {colors.screen.map} 62%, {colors.screen.base})' });
export const shore = css({ fill: 'color-mix(in srgb, {colors.screen.map} 26%, {colors.phone.line})' });
export const georgia = css({ fill: 'color-mix(in srgb, {colors.screen.map} 62%, {colors.screen.mark})' });
export const lakes = css({ fill: 'screen.base' });

export const rivers = css({
  fill: 'none',
  stroke: 'screen.base',
  strokeWidth: '1.4',
  strokeLinejoin: 'round',
  vectorEffect: 'non-scaling-stroke',
});

export const peak = css({ fill: 'color-mix(in srgb, {colors.screen.map} 45%, {colors.phone.line})' });

export const ahead = css({
  ...route,

  stroke: 'color-mix(in srgb, {colors.screen.ink} 45%, transparent)',
  strokeWidth: '1.6',
});

export const flown = css({
  ...route,

  stroke: 'screen.mark',
  strokeWidth: '2.4',
});

export const airport = css({
  fill: 'screen.base',
  stroke: 'screen.ink',
  strokeWidth: '1.6',

  _on: {
    fill: 'screen.mark',
    stroke: 'phone.line',
  },
});

export const plane = css({
  ...inked,

  fill: 'screen.ink',
  strokeWidth: '2.4',
});

export const label = css({
  ...inked,

  fill: 'screen.ink',
  strokeWidth: '3.5',

  fontFamily: 'menu',
  fontSize: '11px',
  lineHeight: '1',
});
