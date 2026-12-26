import { css } from 'styled-system/css';

export const trail = css({
  position: 'absolute',
  zIndex: '1',
  inset: '0',

  display: {
    _small: 'none',
  },

  width: '100%',
  height: '100%',
  overflow: 'visible',

  pointerEvents: 'none',
});

/** Each stretch is a band of its own, so where two of them cross it gets denser, like in the game. */
export const band = css({
  stroke: 'spot.hit',
  strokeWidth: '3.5',
  opacity: '0.82',
});

export const start = css({
  fill: 'spot.hit',
  stroke: 'spot.dark',
  strokeWidth: '0.6',

  cursor: 'pointer',
  pointerEvents: 'auto',
});

export const ring = css({
  fill: 'none',
  stroke: 'spot.paint',
  strokeWidth: '1.2',
  strokeLinecap: 'round',

  animation: {
    _moving: 'spin 2.4s linear infinite',
  },
});
