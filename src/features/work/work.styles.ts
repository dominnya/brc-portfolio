import { css } from 'styled-system/css';

import { lead } from '~/components/shared.styles';

export const work = css({
  '--side': 'max({spacing.gutter}, (100cqw - {sizes.wrap}) / 2)',
  'paddingTop': '3xl',
  'overflow': 'clip',
  '&[data-phase=warming]': { _moving: { overflow: 'visible' } },
});

export const head = css({
  display: 'flex',
  flexDirection: { _small: 'column' },
  justifyContent: 'space-between',
  alignItems: { base: 'flex-end', _small: 'flex-start' },
  gap: { base: 'xl', _small: 'lg' },
  paddingInline: 'var(--side)',
});

export const intro = css(lead);

export const stops = css({
  flex: 'none',
  display: 'grid',
  gridTemplateRows: 'repeat(var(--rows), auto)',
  gridAutoFlow: 'column',
  columnGap: { base: '2xl', _small: 'lg' },
  paddingLeft: { _small: 'lg' },
  paddingRight: { base: 'md', _small: '0' },
});

/** The outfit menu's list. The stop you are at is hollow: it keeps the accent as its colour, only the fill is knocked out. */
export const stop = css({
  'position': 'relative',
  'display': 'block',
  'paddingBlock': '2xs',
  'fontFamily': 'menu',
  'fontSize': { base: 'menu', _small: '1rem' },
  'lineHeight': '1.35',
  'color': 'accent',
  'textDecoration': 'none',
  'whiteSpace': 'nowrap',
  '_active': { color: 'ink' },
  '_current': {
    WebkitTextFillColor: '{colors.paper}',
    WebkitTextStroke: '3px {colors.accent}',
    paintOrder: 'stroke fill',
  },
  '_before': {
    content: '""',
    position: 'absolute',
    top: 'calc(50% - 4px)',
    right: 'calc(100% + 8px)',
    width: '8px',
    height: '8px',
    border: '2px solid {colors.accent}',
    borderRadius: '50%',
    opacity: '0',
  },
  '&[aria-current]::before': { opacity: '1' },
  // Hovered links stutter like in the game: Shakespeareeee. The extra letters take no space, so nothing around them moves.
  '_after': {
    content: 'attr(data-last) attr(data-last) attr(data-last) / ""',
    display: 'none',
    position: 'absolute',
    pointerEvents: 'none',
    animation: 'stutter 220ms step-end',
  },
  '&:focus-visible::after': { display: 'inline' },
  '&:hover::after': { _canHover: { display: 'inline' } },
});

/**
 * The train waits off screen and pulls in the first time you reach it. The whole track moves, not the cars: scroll-snap
 * chases a moving car and drags the train back and forth.
 */
export const train = css({
  'display': 'flex',
  'gap': 'lg',
  'marginTop': 'xl',
  'paddingTop': 'xs',
  'paddingInline': 'var(--side)',
  'paddingBottom': '2xl',
  'overflowX': 'auto',
  'scrollSnapType': 'x proximity',
  'scrollPaddingInline': 'var(--side)',
  'scrollbarWidth': 'none',
  'cursor': 'grab',
  '_focusVisible': { outlineOffset: '-3px' },
  '&[data-held]': {
    'cursor': 'grabbing',
    'scrollSnapType': 'none',
    'scrollBehavior': 'auto',
    '&, & *': { userSelect: 'none' },
  },
  '_moving': {
    '[data-phase=waiting] > &': { _js: { transform: 'translateX(100cqw)', willChange: 'transform' } },
    '[data-phase=warming] > &': {
      transform: 'translateY(var(--up))',
      willChange: 'transform',
      opacity: '0.01',
      pointerEvents: 'none',
    },
    '[data-phase=arrived] > &': { animation: 'arrive 1500ms {easings.out} backwards' },
  },
});
