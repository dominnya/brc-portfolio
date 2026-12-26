import { css } from 'styled-system/css';

import { slide } from '~/components/shared.styles';

/** A wall with one piece per company, a slide each, and a rail at the foot of every one. */
export const jobs = css({
  '--slope': '0.09',
  '--drop': 'calc(100cqw * var(--slope))',
  '--side': 'max({spacing.gutter}, (100cqw - {sizes.wrap}) / 2)',
  '--colors-focus': '{colors.accentInk}',
  '--lift': {
    base: '7svh',
    _small: '0px',
  },
  '--room': 'calc(100svh - {spacing.slideTop} - var(--drop) * 0.6 - var(--lift))',

  'position': 'relative',

  'overflow': 'clip',

  'paddingTop': {
    _small: '2xl',
  },

  'background': 'accent',
  'color': 'accentInk',
});

export const title = css({
  position: {
    base: 'absolute',
    _small: 'relative',
  },
  zIndex: '1',
  top: {
    base: 'slideTop',
    _small: 'auto',
  },
  right: {
    base: 'var(--side)',
    _small: 'auto',
  },

  width: 'fit-content',

  marginLeft: {
    _small: 'var(--side)',
  },
});

/** Every other job is mirrored. */
export const job = css(slide, {
  'position': 'relative',

  'display': 'grid',
  'gridTemplateColumns': {
    base: 'minmax(0, 1.62fr) minmax(0, 1fr)',
    _small: 'minmax(0, 1fr)',
  },
  'alignContent': 'center',
  'alignItems': 'center',
  'columnGap': '2xl',
  'rowGap': {
    _small: 'xl',
  },

  'paddingInline': 'var(--side)',
  'paddingBottom': {
    base: 'calc(var(--drop) * 0.6 + var(--lift))',
    _small: 'calc(var(--drop) + {spacing.xl})',
  },

  // On phones the title is above the first one, and has to stay in view.
  '&:first-child': {
    scrollMarginTop: {
      _small: 'calc({spacing.2xl} + {fontSizes.section})',
    },
  },

  '&:nth-child(even)': {
    gridTemplateColumns: {
      base: 'minmax(0, 1fr) minmax(0, 1.62fr)',
      _small: 'minmax(0, 1fr)',
    },
  },
});

/** The first one makes room for the title. */
export const text = css({
  'position': 'relative',
  'zIndex': '1',

  'li:nth-child(1) > &': {
    paddingTop: {
      base: 'calc({fontSizes.section} + {spacing.sm})',
      _small: '0',
    },
  },
});

export const company = css({ fontSize: 'calc({fontSizes.section} * 0.5)' });

export const when = css({
  marginTop: 'sm',

  fontFamily: 'body',
  fontSize: 'lg',
  lineHeight: '1.35',
});

export const details = css({ marginTop: 'md' });

export const duty = css({
  paddingBlock: 'xs',

  borderTop: '2px solid {colors.accentInk}',

  lineHeight: '1.4',
});

export const tools = css({
  marginTop: 'md',

  fontWeight: '600',
});
