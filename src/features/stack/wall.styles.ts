import { css } from 'styled-system/css';

/** Every project is always on the wall. A combo lights up its matches and lets the rest fade. */
export const wall = css({
  display: {
    base: 'flex',
    _noJs: 'none',
  },
  flexWrap: 'wrap',
  rowGap: '2xs',
  columnGap: 'md',
  order: {
    _small: '2',
  },

  marginTop: 'xs',

  fontSize: {
    base: 'lg',
    _short: 'md',
  },
  lineHeight: {
    base: '1.5',
    _short: '1.35',
  },
});

export const project = css({
  'fontWeight': '600',
  'textDecorationColor': 'transparent',
  'textDecorationThickness': '2px',
  'textUnderlineOffset': '0.2em',

  '_hover': {
    textDecorationColor: 'currentColor',
  },

  '&:active': {
    color: 'accent',
  },

  '&[data-fit=out]:not(:active)': {
    color: 'muted',
  },

  '&[data-fit=out]': {
    fontWeight: '400',
  },

  '&[data-fit=hit]': {
    color: 'accent',

    textDecorationColor: 'currentColor',
  },
});
