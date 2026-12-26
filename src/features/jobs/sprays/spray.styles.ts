import { css } from 'styled-system/css';

const fill = {
  position: 'absolute',
  inset: '0',

  width: '100%',
  height: '100%',
} as const;

/**
 * The pieces are bigger than their column, and the middle one hangs off the edge of the page. In a low window they shrink to
 * the height that is left above the rail.
 */
export const spray = css({
  'position': 'relative',
  'zIndex': '1',

  'aspectRatio': 'var(--ratio)',
  'width': {
    base: 'min(100% + {spacing.lg}, var(--room) * var(--ratio))',
    _small: 'auto',
  },

  'margin': {
    base: '0 calc({spacing.lg} * -1) 0 0',
    _small: '0 calc(var(--side) * -0.7)',
  },

  'li:nth-child(even) > &': {
    order: {
      base: '2',
      _small: '0',
    },
    justifySelf: {
      base: 'end',
      _small: 'auto',
    },

    width: {
      base: 'min(100% + var(--side) * 0.9, var(--room) * var(--ratio))',
      _small: 'auto',
    },

    margin: {
      base: '0 calc(var(--side) * -0.9) 0 0',
      _small: '0 calc(var(--side) * -0.7)',
    },
  },
});

export const layer = css({
  ...fill,

  '&[data-blank]': {
    visibility: 'hidden',
  },
});

export const picture = css({
  'width': '100%',
  'height': '100%',

  '&:has(+ [data-live])': {
    visibility: 'hidden',
  },
});

/** The canvas of a live piece, which may reach out of its box. */
export const canvas = css({
  inset: 'calc(var(--bleed) * -100%)',

  width: 'calc(100% + var(--bleed) * 200%)',
  height: 'calc(100% + var(--bleed) * 200%)',

  pointerEvents: 'none',
});

/** The liquid, cut to the letters of the slab. */
export const slabPaint = css({
  ...fill,

  'clipPath': 'url(#slab-letters)',

  '_noLiquid': {
    display: 'none',
  },

  '& canvas': {
    pointerEvents: 'none',
  },
});

export const slabShine = css({
  ...fill,

  fill: '#fff6e6',

  _noLiquid: {
    display: 'none',
  },
});

/** One flat coat of paint in the shape of the picture. */
export const coat = css({
  ...fill,

  filter: 'url(#spray-coat)',
});

export const flood = css({ floodColor: '{colors.accentInk}' });
