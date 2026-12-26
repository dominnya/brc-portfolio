import { css } from 'styled-system/css';

import { needsJs } from '~/components/shared.styles';

/** Six slabs of marble hanging off the top edge. */
export const bar = css(needsJs, {
  position: 'fixed',
  zIndex: '45',
  top: '0',
  right: '0',

  display: 'flex',
  alignItems: 'center',
  gap: {
    base: 'md',
    _small: 'xs',
  },

  height: {
    base: '60px',
    _small: '54px',
  },

  paddingLeft: {
    base: 'lg',
    _small: 'md',
  },
  paddingRight: {
    base: 'lg',
    _small: 'sm',
  },

  background: 'paper',

  borderBottomLeftRadius: 'corner',
});

export const outfitName = css({
  display: {
    _small: 'none',
  },

  minWidth: '5.5em',

  color: 'accent',

  textAlign: 'right',
  fontFamily: 'menu',
  fontSize: 'sm',
  lineHeight: '1',
});

export const slabs = css({
  display: 'flex',
  gap: 'xs',
});

export const slab = css({
  'position': 'relative',

  'width': {
    base: '30px',
    _small: '27px',
  },
  'height': {
    base: '30px',
    _small: '26px',
  },
  'overflow': 'hidden',

  'background': 'rule',

  'transform': 'skewX(-14deg)',
  'transition': 'transform 260ms {easings.out}',

  'cursor': 'pointer',

  '&:hover:not(:has(:checked))': {
    transform: 'skewX(-14deg) scaleY(1.2)',
  },

  '&:has(:checked)': {
    transform: 'skewX(-14deg) scaleY(1.4)',
  },

  '&:has(:checked):not(:has(:focus-visible))': {
    outline: '3px solid {colors.ink}',
    outlineOffset: '0',
  },

  '&:has(:focus-visible)': {
    outline: '3px solid {colors.focus}',
    outlineOffset: '3px',
  },
});

export const radio = css({
  position: 'absolute',
  zIndex: '1',
  inset: '0',

  width: '100%',
  height: '100%',

  margin: '0',

  opacity: '0',

  cursor: 'pointer',
});

export const freeze = css({
  position: 'relative',

  width: '32px',
  height: '44px',

  padding: '0',

  background: 'none',

  border: '0',

  cursor: 'pointer',
});

/** A pause sign, or a play sign while the liquid is frozen. */
export const freezeIcon = css({
  'display': 'block',

  'width': '14px',
  'height': '16px',

  'margin': 'auto',

  'background': 'linear-gradient(90deg, {colors.ink} 5px, transparent 5px 9px, {colors.ink} 9px)',

  '[aria-pressed="true"] > &': {
    background: 'ink',

    clipPath: 'polygon(0 0, 100% 50%, 0 100%)',
  },

  'button:hover:not(:active) > &': {
    opacity: '0.7',
  },

  'button:active > &': {
    opacity: '0.5',
  },
});
