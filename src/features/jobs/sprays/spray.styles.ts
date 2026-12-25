import { css } from 'styled-system/css';

const fill = { position: 'absolute', inset: '0', width: '100%', height: '100%' } as const;

/** The pieces are bigger than their column, and the middle one hangs off the edge of the page. */
export const spray = css({
  'position': 'relative',
  'zIndex': '1',
  'margin': {
    base: '0 calc({spacing.lg} * -1) calc(var(--drop) * 0.72) 0',
    _small: '0 calc(var(--side) * -0.7)',
  },
  'li:nth-child(1) > &': { marginTop: { base: 'calc({fontSizes.section} * -1.1)', _small: '0' } },
  'li:nth-child(even) > &': {
    order: { base: '2', _small: '0' },
    margin: {
      base: '0 calc(var(--side) * -0.9 - 2cqw) calc(var(--drop) * 0.6) -4cqw',
      _small: '0 calc(var(--side) * -0.7)',
    },
  },
});

export const layer = css({ ...fill, '&[data-blank]': { visibility: 'hidden' } });
export const picture = css({ 'width': '100%', 'height': '100%', '&:has(+ [data-live])': { visibility: 'hidden' } });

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
  '_noLiquid': { display: 'none' },
  '& canvas': { pointerEvents: 'none' },
});
export const slabShine = css({ ...fill, fill: '#fff6e6', _noLiquid: { display: 'none' } });

/** One flat coat of paint in the shape of the picture. */
export const coat = css({ ...fill, filter: 'url(#spray-coat)' });
export const flood = css({ floodColor: '{colors.accentInk}' });
