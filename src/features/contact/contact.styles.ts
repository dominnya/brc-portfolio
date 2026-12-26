import { css } from 'styled-system/css';

import { needsJs, slide } from '~/components/shared.styles';

const footerHeight = '116px';

/** The phone's list, page-sized. It shares its slide with the footer. */
export const contact = css(slide, {
  '--colors-focus': '{colors.screen.ink}',
  '--side': 'max({spacing.gutter}, (100% - {sizes.wrap}) / 2)',

  'display': 'flex',
  'flexDirection': 'column',

  'minHeight': {
    base: `calc(100svh - ${footerHeight})`,
    _small: 'auto',
  },

  'paddingBottom': '0',

  'color': 'screen.ink',
});

export const tab = css({
  'position': 'relative',

  'flex': 'none',

  'height': '112px',

  '& svg': {
    width: 'min(100%, 860px)',
    height: '100%',

    fill: 'screen.bar',
  },
});

export const title = css({
  position: 'absolute',
  left: 'var(--side)',
  bottom: 'md',

  fontSize: 'clamp(2.75rem, 5vw, 4.5rem)',
});

export const clock = css(needsJs, {
  position: 'absolute',
  right: 'var(--side)',
  bottom: 'xl',

  display: {
    _small: 'none',
  },

  color: 'ink',

  fontFamily: 'body',
  fontSize: 'lg',
  lineHeight: '1.3',
});

export const list = css({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-evenly',
  flex: '1',

  marginTop: 'calc({spacing.lg} * -1)',
  paddingBlock: {
    base: 'lg',
    _short: 'xs',
  },

  background:
    'repeating-linear-gradient(transparent 0 3px, color-mix(in srgb, {colors.phone.line} 35%, transparent) 3px 5px), {colors.screen.base}',

  borderTop: '24px solid {colors.screen.bar}',
});

export const row = css({
  'position': 'relative',

  'display': 'flex',
  'flexWrap': 'wrap',
  'alignItems': 'center',
  'justifyContent': 'space-between',
  'columnGap': 'lg',

  'minHeight': {
    base: 'clamp(64px, 9svh, 96px)',
    _short: '52px',
  },

  'marginLeft': 'calc(var(--side) - {spacing.lg})',
  'paddingBlock': {
    base: 'sm',
    _short: '0',
    _small: 'md',
  },
  'paddingLeft': 'lg',
  'paddingRight': 'calc(var(--side) + {spacing.xl})',

  'borderRadius': '44px 0 0 44px',

  'textDecoration': 'none',

  '&:is(:hover, :focus-visible)': {
    background: 'screen.bar',
  },

  '_focusVisible': {
    outlineOffset: '-4px',
  },

  '_active': {
    color: 'screen.mark',
  },

  '_after': {
    content: '""',
    position: 'absolute',
    right: 'var(--side)',
    top: 'calc(50% - 11px)',

    width: '13px',
    height: '22px',

    background: 'screen.mark',
    opacity: '0',

    clipPath: 'polygon(0 0, 100% 50%, 0 100%)',
  },

  '&:is(:hover, :focus-visible)::after': {
    opacity: '1',
  },
});

export const label = css({
  'fontFamily': 'menu',
  'fontSize': 'clamp(1.375rem, 2.8vw, 2.5rem)',
  'lineHeight': '1.2',

  'transition': 'transform 260ms {easings.out}',

  'a:hover > &': {
    transform: 'translateX(12px)',
  },
});

export const handle = css({
  fontFamily: 'body',
  fontSize: 'line',
  lineHeight: '1.2',
  overflowWrap: 'anywhere',
});

export const footer = css({
  display: 'grid',
  alignItems: 'center',

  minHeight: footerHeight,

  paddingTop: 'lg',
  paddingInline: {
    base: 'max({spacing.gutter}, (100% - {sizes.wrap}) / 2)',
    _small: 'gutter',
  },
  paddingBottom: {
    base: 'lg',
    _small: '100px',
  },

  color: 'muted',
});
