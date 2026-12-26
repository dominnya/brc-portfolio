import { css } from 'styled-system/css';

import { flareLeft, speaker } from '~/components/shared.styles';

export const panel = css({
  position: {
    base: 'absolute',
    _small: 'relative',
  },
  right: '0',
  bottom: '0',
  left: {
    base: 'calc({spacing.gutter} + {sizes.phone} + {spacing.xl})',
    _small: '0',
  },

  paddingTop: 'xl',
  paddingRight: {
    base: 'gutter',
    _medium: '230px',
    _small: 'gutter',
  },
  paddingBottom: {
    base: 'xl',
    _small: '100px',
  },
  paddingLeft: {
    base: 'xl',
    _small: 'gutter',
  },

  background: 'paper',

  borderTopLeftRadius: {
    base: 'corner',
    _small: '0',
  },
});

export const nameTag = css(speaker, {
  left: {
    base: 'calc({radii.corner} + {radii.tab})',
    _small: '{radii.tab}',
  },
});

export const line = css({
  maxWidth: '34ch',

  fontFamily: 'body',
  fontSize: 'line',
  lineHeight: '1.25',
  textWrap: 'balance',
});

/** The REP counter: a corner of its own on the panel. */
export const rep = css({
  position: {
    base: 'absolute',
    _small: 'static',
  },
  top: '-56px',
  right: '0',
  bottom: '0',

  display: 'flex',
  flexDirection: {
    base: 'column',
    _small: 'row',
  },
  justifyContent: {
    base: 'center',
    _small: 'flex-start',
  },
  alignItems: {
    base: 'flex-end',
    _small: 'baseline',
  },
  gap: {
    _small: 'sm',
  },

  marginTop: {
    _small: 'lg',
  },
  paddingRight: {
    base: 'gutter',
    _small: '0',
  },
  paddingLeft: {
    base: 'xl',
    _small: '0',
  },

  background: 'paper',

  borderTopLeftRadius: 'corner',

  fontFamily: 'body',
  fontSize: 'md',
  lineHeight: '1.3',
  textDecoration: 'none',

  _before: {
    ...flareLeft,

    top: 'calc(56px - {radii.tab})',

    display: {
      _small: 'none',
    },
  },

  _focusVisible: {
    outlineOffset: '-8px',
  },
});

export const repLabel = css({
  fontFamily: 'display',
  fontWeight: '800',
  fontSize: 'lg',
  lineHeight: '1',
});

export const repCount = css({
  'color': 'accent',

  'fontFamily': 'display',
  'fontWeight': '800',
  'fontSize': {
    base: 'clamp(3.5rem, 7vw, 6.5rem)',
    _small: '2.5rem',
  },
  'lineHeight': '1',
  'fontVariantNumeric': 'tabular-nums',

  'a:active > &': {
    color: 'ink',
  },
});

export const repUnit = css({
  'a:hover > &': {
    textDecoration: 'underline',
    textUnderlineOffset: '0.2em',
  },
});
