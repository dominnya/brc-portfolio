import { css } from 'styled-system/css';

import { needsJs, paintWindow } from '~/components/shared.styles';

/**
 * The box is the circle. The targets are around it, about a sixth of its width further out, so it is as big as the slide
 * allows with them.
 */
export const ring = css(needsJs, {
  position: 'relative',

  containerType: 'inline-size',
  order: {
    _small: '1',
  },
  justifySelf: 'center',
  alignSelf: 'center',

  width: {
    base: 'min(75% - 60px, 70svh)',
    _medium: 'min(75% - 60px, 500px)',
    _small: '100%',
  },
  aspectRatio: {
    base: '1',
    _small: 'auto',
  },

  marginBlock: {
    _medium: '100px',
    _small: '0',
  },
  marginTop: {
    _small: 'xl',
  },

  touchAction: {
    base: 'none',
    _small: 'auto',
  },
});

export const spot = css({
  position: {
    base: 'absolute',
    _small: 'relative',
  },
  inset: {
    base: '0',
    _small: 'auto',
  },

  width: {
    _small: 'min(100%, 360px)',
  },
  aspectRatio: {
    _small: '1',
  },

  marginInline: {
    _small: 'auto',
  },
});

export const paint = css(paintWindow, {
  position: 'absolute',
  inset: '0',

  background: 'paper',

  borderRadius: '50%',
  boxShadow: '0 0 0 2px {colors.ink}',
});

/** The graffiti of a project: the biggest square that fits the circle, on top of the lines. */
export const piece = css({
  'position': 'absolute',
  'zIndex': '2',
  'inset': '14.8%',

  '& > *': {
    position: 'absolute',
    inset: '0',

    width: '100%',
    height: '100%',
  },
});

export const coat = css({
  background: 'spot.paint',

  mask: 'var(--piece) center / contain no-repeat',
});

export const picture = css({ zIndex: '1' });

export const dots = css({
  position: 'relative',
  zIndex: '3',

  display: {
    _small: 'flex',
  },
  flexWrap: {
    _small: 'wrap',
  },
  rowGap: {
    _small: 'sm',
  },
  columnGap: {
    _small: 'md',
  },

  height: '100%',

  marginTop: {
    _small: 'lg',
  },
  // Room for the corners that lean out.
  paddingInline: {
    _small: '6px',
  },

  pointerEvents: {
    base: 'none',
    _small: 'auto',
  },
});
