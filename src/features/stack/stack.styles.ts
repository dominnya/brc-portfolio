import { css } from 'styled-system/css';

import { lead, needsJs } from '~/components/shared.styles';

/** On phones the dots come first, then what they found, so a tap shows its result right below. */
export const stack = css({
  display: { base: 'grid', _small: 'flex' },
  flexDirection: { _small: 'column' },
  gridTemplateColumns: { base: 'minmax(0, 5fr) minmax(0, 7fr)', _medium: 'minmax(0, 1fr)' },
  alignItems: { _small: 'stretch' },
  rowGap: { base: '2xl', _small: '0' },
  columnGap: { base: 'xl', _small: '0' },
  maxWidth: 'calc({sizes.wrap} + 2 * {spacing.gutter})',
  marginInline: 'auto',
  paddingTop: { base: '3xl', _small: '2xl' },
  paddingInline: 'gutter',
  paddingBottom: { base: '4xl', _small: '3xl' },
});

export const text = css({ alignSelf: 'center', display: { _small: 'contents' } });
export const intro = css(lead, needsJs);
export const live = css(needsJs, { order: { _small: '2' } });

export const verdict = css({
  minHeight: '2.7em',
  marginTop: 'lg',
  fontFamily: 'menu',
  fontSize: 'menu',
  lineHeight: '1.35',
  color: 'accent',
});

/** Every project is always on the wall. A combo lights up its matches and lets the rest fade. */
export const wall = css({
  display: { base: 'flex', _noJs: 'none' },
  flexWrap: 'wrap',
  rowGap: '2xs',
  columnGap: 'md',
  order: { _small: '2' },
  marginTop: 'xs',
  fontSize: 'lg',
  lineHeight: '1.5',
});

export const project = css({
  'fontWeight': '600',
  'textDecorationColor': 'transparent',
  'textDecorationThickness': '2px',
  'textUnderlineOffset': '0.2em',
  '_hover': { textDecorationColor: 'currentColor' },
  '&:active': { color: 'accent' },
  '&[data-fit=out]:not(:active)': { color: 'muted' },
  '&[data-fit=out]': { fontWeight: '400' },
  '&[data-fit=hit]': { color: 'accent', textDecorationColor: 'currentColor' },
});

export const clear = css(needsJs, {
  'order': { _small: '2' },
  'alignSelf': { _small: 'flex-start' },
  'minHeight': '44px',
  'marginTop': 'xs',
  'padding': '0',
  'background': 'none',
  'border': '0',
  'color': 'ink',
  'textDecoration': 'underline',
  'textUnderlineOffset': '0.25em',
  'cursor': 'pointer',
  '&:hover:not(:active, :disabled)': { color: 'accent' },
  '&:disabled': { color: 'muted', textDecoration: 'none', cursor: 'default' },
});

export const skills = css({
  gridColumn: '1 / -1',
  order: { _small: '3' },
  display: 'grid',
  gridTemplateColumns: { base: 'repeat(3, minmax(0, 1fr))', _small: 'repeat(2, minmax(0, 1fr))' },
  gap: { base: 'xl', _small: 'lg' },
  marginTop: { _small: 'xl' },
  paddingTop: 'xl',
  borderTop: '6px solid {colors.ink}',
});

export const skill = css({ fontFamily: 'display', fontWeight: '800', fontSize: 'title', lineHeight: '1.15' });
export const tools = css({ marginTop: '2xs', color: 'muted', fontSize: 'lg' });
