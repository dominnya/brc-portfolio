import { css } from 'styled-system/css';

import { lead, needsJs, slide } from '~/components/shared.styles';

/** On phones the dots come first, then what they found, so a tap shows its result right below. */
export const stack = css(slide, {
  display: {
    base: 'grid',
    _small: 'flex',
  },
  flexDirection: {
    _small: 'column',
  },
  gridTemplateColumns: {
    base: 'minmax(0, 5fr) minmax(0, 9fr)',
    _medium: 'minmax(0, 1fr)',
  },
  alignContent: 'center',
  alignItems: {
    _small: 'stretch',
  },
  columnGap: {
    base: 'xl',
    _small: '0',
  },

  // The circle may use the margin on its side.
  paddingLeft: {
    base: 'max({spacing.gutter}, (100cqw - {sizes.wrap}) / 2)',
    _small: 'gutter',
  },
  paddingRight: {
    base: '{spacing.lg}',
    _small: 'gutter',
  },
});

export const text = css({
  alignSelf: 'center',
  display: {
    _small: 'contents',
  },
});

export const intro = css(lead, needsJs, {
  display: {
    _short: 'none',
  },
});

/** Words about the circle, and what phones say instead: they have slabs, and nothing to connect. */
export const ringOnly = css({
  display: {
    _small: 'none',
  },
});

export const slabsOnly = css({
  display: {
    base: 'none',
    _small: 'inline',
  },
});

export const live = css(needsJs, {
  order: {
    _small: '2',
  },
});

export const verdict = css({
  minHeight: {
    base: '2.7em',
    _short: '1.35em',
  },

  marginTop: {
    base: 'lg',
    _short: 'sm',
  },

  color: 'accent',

  fontFamily: 'menu',
  fontSize: 'menu',
  lineHeight: '1.35',
});

export const clear = css(needsJs, {
  'order': {
    _small: '2',
  },
  'alignSelf': {
    _small: 'flex-start',
  },

  'minHeight': '44px',

  'marginTop': 'xs',
  'padding': '0',

  'background': 'none',
  'color': 'ink',

  'border': '0',

  'textDecoration': 'underline',
  'textUnderlineOffset': '0.25em',

  'cursor': 'pointer',

  '&:hover:not(:active, :disabled)': {
    color: 'accent',
  },

  '&:disabled': {
    color: 'muted',

    textDecoration: 'none',

    cursor: 'default',
  },
});

export const skills = css({
  order: {
    _small: '3',
  },
  display: 'grid',
  gridTemplateColumns: {
    base: 'repeat(3, auto)',
    _small: 'repeat(2, minmax(0, 1fr))',
  },
  justifyContent: 'space-between',
  gap: 'md',

  marginTop: {
    base: 'lg',
    _short: 'xs',
    _small: 'xl',
  },
  paddingTop: {
    base: 'lg',
    _short: 'md',
  },

  borderTop: '6px solid {colors.ink}',
});

export const skill = css({
  fontFamily: 'display',
  fontWeight: '800',
  fontSize: 'lg',
  lineHeight: '1.15',
});

export const tools = css({
  marginTop: '2xs',

  color: 'muted',
});
