import { css } from 'styled-system/css';

/** As big next to the circle as in the game. Whatever is on this scale is in units of 0.273% of the circle. */
export const cell = css({
  'flex': 'none',

  'width': {
    base: '15.3cqw',
    _small: '36px',
  },
  'height': {
    base: '15.3cqw',
    _small: '36px',
  },
  'overflow': 'visible',

  'transform': 'rotate(var(--turn))',
  'transition': 'transform 240ms cubic-bezier(0.34, 1.56, 0.64, 1)',

  'button:hover:not(:active, :disabled) > &': {
    transform: 'rotate(var(--turn)) scale(1.14)',
  },
});

export const edge = css({
  fill: 'spot.edge',
  stroke: 'spot.edge',
  strokeWidth: '6',
  strokeLinejoin: 'round',
});

export const body = css({
  'fill': 'spot.dark',
  'stroke': 'spot.dark',
  'strokeWidth': '2.4',

  'transition': 'fill 120ms',

  'button[aria-pressed="true"] &': {
    fill: 'spot.hit',
  },
});

export const inner = css({
  'fill': 'spot.hit',
  'stroke': 'spot.dark',
  'strokeWidth': '2',

  'button:disabled &': {
    fill: 'spot.dark',
  },

  // Once both are yellow there is no line between them.
  'button[aria-pressed="true"] &': {
    opacity: '0',
  },
});
