import { css } from 'styled-system/css';

/** The cars with a cab are longer by its nose. */
export const car = css({
  'flex': '0 0 var(--car)',

  'scrollSnapAlign': 'start',

  '&[data-end]': {
    flexBasis: 'calc(var(--car) + var(--nose))',
  },
});

/** The name. Short ones stand next to the window instead of above it. */
export const piece = css({
  'position': 'absolute',
  'insetInline': '0',
  'top': {
    base: 'calc(34 * var(--unit))',
    _small: '28px',
  },

  'paddingInline': {
    base: 'xl',
    _small: '20px',
  },

  'color': 'liquid.5',

  'fontWeight': '900',
  'fontSize': {
    base: 'min((var(--car) - 100px) / var(--em), 108 * var(--unit))',
    _small: 'min((var(--car) - 64px) / var(--em-part), 5.5rem)',
  },
  'textAlign': 'center',
  'textTransform': 'uppercase',
  'whiteSpace': 'nowrap',

  '[data-side] &': {
    top: {
      base: '0',
      _small: '28px',
    },
    right: {
      base: '43%',
      _small: '0',
    },
    bottom: {
      base: 'calc(24 * var(--unit))',
      _small: 'auto',
    },

    display: {
      base: 'grid',
      _small: 'block',
    },
    placeItems: 'center',

    fontSize: {
      base: 'min(var(--car) * 0.46 / var(--em), 170 * var(--unit))',
      _small: 'min((var(--car) - 64px) / var(--em-part), 5.5rem)',
    },
  },

  '[data-side][data-flipped] &': {
    right: '0',
    left: {
      base: '43%',
      _small: '0',
    },
  },
});

export const part = css({
  display: {
    _small: 'block',
  },
});

/**
 * On the wide stripe. Where there are doors it keeps to the window's side of them. Every line is as high as the stripe, so
 * a year that has no room next to the stack wraps out of sight.
 */
export const sign = css({
  'position': 'absolute',
  'insetInline': {
    base: 'calc(36 * var(--unit))',
    _small: '12px',
  },
  'bottom': 'calc(var(--livery) * 0.38)',

  'display': 'flex',
  'flexWrap': 'wrap',
  'justifyContent': 'space-between',
  'columnGap': 'md',

  'height': 'calc(var(--livery) * 0.36)',
  'overflow': 'hidden',

  'color': 'train.ink',

  'fontFamily': 'menu',
  'fontSize': {
    base: 'min({fontSizes.sm}, 25 * var(--unit))',
    _small: 'min({fontSizes.sm}, 43 * var(--unit))',
  },
  'lineHeight': 'calc(var(--livery) * 0.36)',
  'whiteSpace': 'nowrap',

  '[data-doors] &': {
    left: {
      base: 'calc(440 * var(--unit))',
      _small: '12px',
    },
  },

  '[data-doors][data-flipped] &': {
    right: {
      base: 'calc(440 * var(--unit))',
      _small: '12px',
    },
    left: {
      base: 'calc(36 * var(--unit))',
      _small: '12px',
    },
  },
});

export const since = css({
  display: {
    _small: 'none',
  },
});

/** The text and its links share their lines. They start a little lower than the beam ends. */
export const platform = css({
  display: 'grid',
  gridTemplateColumns: {
    base: 'minmax(0, 58ch) auto',
    _small: 'minmax(0, 1fr)',
  },
  justifyContent: 'start',
  columnGap: '2xl',
  rowGap: 'xs',

  paddingTop: {
    base: 'calc({spacing.lg} + 12px)',
    _short: 'md',
  },

  fontSize: {
    base: 'lg',
    _short: 'md',
  },
  lineHeight: '1.45',
});
