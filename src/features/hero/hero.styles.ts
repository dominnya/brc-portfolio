import { css } from 'styled-system/css';

import { paintWindow } from '~/components/shared.styles';

/** Gameplay HUD: the name in paint at full width, and a solid panel cut into it. */
export const hero = css({
  position: 'relative',

  display: {
    _small: 'grid',
  },
  gridTemplateRows: {
    _small: 'minmax(400px, 1fr) auto',
  },

  height: {
    base: '100svh',
    _small: 'auto',
  },
  minHeight: {
    base: '640px',
    _small: '100svh',
  },

  scrollSnapAlign: 'start',
  scrollSnapStop: 'always',
});

export const sky = css(paintWindow, {
  position: {
    base: 'absolute',
    _small: 'relative',
  },
  inset: '0',
});

export const name = css({
  position: 'absolute',
  insetInline: {
    base: 'gutter',
    _small: 'md',
  },
  top: {
    base: 'clamp(72px, 10.5svh, 140px)',
    _small: '54px',
  },
  bottom: {
    _small: '24px',
  },

  display: {
    _small: 'grid',
  },
  placeContent: {
    _small: 'center',
  },

  color: 'liquid.5',

  fontSize: {
    base: 'min((100cqw - 2 * {spacing.gutter}) / 4.32, 44svh)',
    _small: 'min((100cqw - 56px) / 2.42, 24svh)',
  },
  fontWeight: '900',
  lineHeight: {
    _small: '0.95',
  },
  textAlign: 'center',
  textTransform: 'uppercase',
  whiteSpace: 'nowrap',
});

export const syllable = css({
  display: {
    _small: 'block',
  },
});
