import { css } from 'styled-system/css';

import { paintWindow, slide, speaker } from '~/components/shared.styles';

/** Character intro on a dance floor, under a liquid sky. */
export const about = css(slide, {
  display: 'grid',
  gridTemplateColumns: {
    base: 'minmax(0, 7fr) minmax(0, 5fr)',
    _medium: 'minmax(0, 1fr)',
  },
  alignItems: 'end',
  gap: {
    base: '2xl',
    _small: 'xl',
  },

  paddingTop: '4xl',
  paddingBottom: '0',
  paddingRight: {
    base: 'max({spacing.gutter}, (100cqw - {sizes.wrap}) / 2)',
    _medium: '0',
  },
});

export const scene = css({
  position: 'relative',

  height: {
    base: 'clamp(360px, min(62svh, 34cqw), 620px)',
    _medium: 'clamp(300px, 40svh, 600px)',
    _small: '300px',
  },

  clipPath: 'inset(-220px 0 -2px 0)',
});

export const sky = css(paintWindow, {
  position: 'absolute',
  inset: '0',
});

/** Cut out like a sticker, standing proud of the window. The outline is part of the image. */
export const portrait = css({
  position: 'absolute',
  right: {
    base: '-6px',
    _small: '0',
  },
  bottom: '0',

  width: {
    base: 'min(94%, 860px)',
    _small: '100%',
  },
  height: 'auto',
});

export const caption = css(speaker, {
  left: 'calc({spacing.gutter} + {radii.tab})',
  bottom: '-1px',

  paddingBottom: 'xs',
});

export const text = css({
  alignSelf: 'center',

  paddingInline: {
    _medium: 'gutter',
  },
  paddingBottom: 'lg',

  fontSize: 'lg',
  lineHeight: '1.55',
});

export const paragraph = css({
  'maxWidth': '44ch',

  'marginTop': 'md',

  'h2 + &': {
    marginTop: 'lg',
  },
});

export const facts = css({
  display: 'flex',
  flexWrap: 'wrap',
  rowGap: 'sm',
  columnGap: 'xl',

  marginTop: 'xl',
});

export const term = css({
  color: 'muted',

  fontSize: 'md',
});

export const detail = css({
  color: 'accent',

  fontFamily: 'menu',
  fontSize: 'menu',
  lineHeight: '1.3',
});
