import { css } from 'styled-system/css';

import { flareLeft, paintWindow, speaker } from '~/components/shared.styles';

/** Gameplay HUD: the name in paint at full width, and a solid panel cut into it. */
export const hero = css({
  position: 'relative',
  display: { _small: 'grid' },
  gridTemplateRows: { _small: 'minmax(400px, 1fr) auto' },
  height: { base: '100svh', _small: 'auto' },
  minHeight: { base: '640px', _small: '100svh' },
});

export const sky = css(paintWindow, { position: { base: 'absolute', _small: 'relative' }, inset: '0' });

export const name = css({
  position: 'absolute',
  insetInline: { base: 'gutter', _small: 'md' },
  top: { base: 'clamp(72px, 10.5svh, 140px)', _small: '54px' },
  bottom: { _small: '24px' },
  display: { _small: 'grid' },
  placeContent: { _small: 'center' },
  fontSize: {
    base: 'min((100cqw - 2 * {spacing.gutter}) / 4.32, 44svh)',
    _small: 'min((100cqw - 56px) / 2.42, 24svh)',
  },
  fontWeight: '900',
  lineHeight: { _small: '0.95' },
  textAlign: 'center',
  textTransform: 'uppercase',
  color: 'liquid.5',
  whiteSpace: 'nowrap',
});

export const syllable = css({ display: { _small: 'block' } });

export const panel = css({
  position: { base: 'absolute', _small: 'relative' },
  right: '0',
  bottom: '0',
  left: { base: 'calc({spacing.gutter} + {sizes.phone} + {spacing.xl})', _small: '0' },
  paddingTop: 'xl',
  paddingRight: { base: 'gutter', _medium: '230px', _small: 'gutter' },
  paddingBottom: { base: 'xl', _small: '100px' },
  paddingLeft: { base: 'xl', _small: 'gutter' },
  background: 'paper',
  borderTopLeftRadius: { base: 'corner', _small: '0' },
});

export const nameTag = css(speaker, { left: { base: 'calc({radii.corner} + {radii.tab})', _small: '{radii.tab}' } });

export const line = css({
  maxWidth: '34ch',
  fontFamily: 'body',
  fontSize: 'line',
  lineHeight: '1.25',
  textWrap: 'balance',
});

/** The REP counter: a corner of its own on the panel. */
export const rep = css({
  position: { base: 'absolute', _small: 'static' },
  top: '-56px',
  right: '0',
  bottom: '0',
  display: 'flex',
  flexDirection: { base: 'column', _small: 'row' },
  justifyContent: { base: 'center', _small: 'flex-start' },
  alignItems: { base: 'flex-end', _small: 'baseline' },
  gap: { _small: 'sm' },
  marginTop: { _small: 'lg' },
  paddingRight: { base: 'gutter', _small: '0' },
  paddingLeft: { base: 'xl', _small: '0' },
  background: 'paper',
  borderTopLeftRadius: 'corner',
  fontFamily: 'body',
  fontSize: 'md',
  lineHeight: '1.3',
  textDecoration: 'none',
  _before: { ...flareLeft, display: { _small: 'none' }, top: 'calc(56px - {radii.tab})' },
  _focusVisible: { outlineOffset: '-8px' },
});

export const repLabel = css({ fontFamily: 'display', fontWeight: '800', fontSize: 'lg', lineHeight: '1' });

export const repCount = css({
  'fontFamily': 'display',
  'fontWeight': '800',
  'fontSize': { base: 'clamp(3.5rem, 7vw, 6.5rem)', _small: '2.5rem' },
  'lineHeight': '1',
  'fontVariantNumeric': 'tabular-nums',
  'color': 'accent',
  'a:active > &': { color: 'ink' },
});

export const repUnit = css({ 'a:hover > &': { textDecoration: 'underline', textUnderlineOffset: '0.2em' } });
