import { css } from 'styled-system/css';

import { slide } from '~/components/shared.styles';

/** The free space of the slide goes around the train. */
export const work = css(slide, {
  '--side': 'max({spacing.gutter}, (100cqw - {sizes.wrap}) / 2)',

  'display': 'flex',
  'flexDirection': 'column',
  'justifyContent': 'space-between',

  'overflow': 'clip',

  '&[data-phase=warming]': {
    _moving: {
      overflow: 'visible',
    },
  },
});

/** The title, and next to it how to get around. */
export const head = css({
  display: 'flex',
  flexDirection: {
    _small: 'column',
  },
  justifyContent: 'space-between',
  alignItems: {
    base: 'flex-end',
    _small: 'stretch',
  },
  gap: {
    base: '2xl',
    _small: 'md',
  },

  paddingInline: 'var(--side)',
});

export const guide = css({
  display: 'flex',
  flexDirection: 'column',
  flex: '1',
  gap: '2xs',

  maxWidth: '820px',
});

export const intro = css({
  display: {
    _short: 'none',
  },

  fontSize: 'lg',
  lineHeight: '1.45',
});

/**
 * Everything on the rail is measured in units, a thousandth of a car, so a car keeps the proportions it has in the game.
 * Only phones get a shorter and taller one. The beam stays where it is, and the train moves along it.
 */
export const track = css({
  '--car': {
    base: 'min(86cqw, max(940px, 84svh), max(540px, 127svh - 372px))',
    _short: 'min(86cqw, max(480px, 127svh - 345px))',
    _small: '80cqw',
  },
  '--unit': 'calc(var(--car) / 1000)',
  '--roof': {
    base: 'calc(46 * var(--unit))',
    _small: '24px',
  },
  '--wall': {
    base: 'calc(500 * var(--unit))',
    _small: '430px',
  },
  '--livery': {
    base: 'calc(150 * var(--unit))',
    _small: '112px',
  },
  '--skirt': {
    base: 'calc(120 * var(--unit))',
    _small: '60px',
  },
  '--nose': 'calc(160 * var(--unit))',
  '--gap': {
    base: 'calc(72 * var(--unit))',
    _small: '28px',
  },

  'position': 'relative',

  'marginTop': {
    base: 'xs',
    _short: '0',
    _small: 'lg',
  },

  '_before': {
    content: '""',
    position: 'absolute',
    insetInline: '0',
    top: 'calc({spacing.xs} + var(--roof) + var(--wall) + var(--skirt) * 0.3)',

    height: 'calc(var(--skirt) * 0.7 + 12px)',

    background: 'rule',

    borderBlock: '4px solid {colors.ink}',
  },
});

/**
 * The train waits off screen and pulls in the first time you reach it. The whole train moves, not the cars: scroll-snap
 * chases a moving car and drags the train back and forth.
 */
export const train = css({
  'position': 'relative',

  'display': 'flex',
  'gap': 'var(--gap)',

  'overflowX': 'auto',

  'paddingTop': 'xs',
  'paddingInline': 'var(--side)',

  'scrollSnapType': 'x proximity',
  'scrollPaddingInline': 'var(--side)',
  'scrollbarWidth': 'none',

  'cursor': 'grab',

  '_focusVisible': {
    outlineOffset: '-3px',
  },

  '&[data-held]': {
    'scrollSnapType': 'none',
    'scrollBehavior': 'auto',

    'cursor': 'grabbing',

    '&, & *': {
      userSelect: 'none',
    },
  },

  '_moving': {
    '[data-phase=waiting] &': {
      _js: {
        transform: 'translateX(100cqw)',
        willChange: 'transform',
      },
    },

    '[data-phase=warming] &': {
      opacity: '0.01',

      transform: 'translateY(var(--up))',
      willChange: 'transform',

      pointerEvents: 'none',
    },

    '[data-phase=arrived] &': {
      animation: 'arrive 1500ms {easings.out} backwards',
    },
  },
});
