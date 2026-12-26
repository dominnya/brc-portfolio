import type { FontfaceRule } from '@pandacss/types';

/** Element defaults. Everything with a name of its own is styled next to its component. */
export const globalCss = {
  '*, *::before, *::after': {
    boxSizing: 'border-box',
  },

  'html, body': {
    overflowX: 'clip',
  },

  'html': {
    scrollBehavior: 'smooth',
    scrollSnapType: 'y proximity',
    scrollbarColor: '{colors.muted} {colors.paper}',

    colorScheme: 'dark',
  },

  // The page goes slide by slide where every slide fits the screen, and snaps gently where some are longer.
  '@media (min-width: 64.01rem) and (min-height: 40rem)': {
    html: {
      scrollSnapType: 'y mandatory',
    },
  },

  '[data-theme=plaza], [data-theme=railcar]': {
    colorScheme: 'light',
  },

  'body': {
    margin: '0',

    background: 'paper',
    color: 'ink',

    fontFamily: 'read',
    fontSize: 'md',
    lineHeight: '1.6',
    WebkitFontSmoothing: 'antialiased',
  },

  'h1, h2, h3, p, ul, ol, dl, dd, fieldset, figure, pre': {
    minWidth: '0',

    margin: '0',
    padding: '0',

    border: '0',
  },

  'h1, h2, h3': {
    textWrap: 'balance',
    fontFamily: 'display',
    fontWeight: '800',
    lineHeight: '1',
    overflowWrap: 'break-word',
  },

  'h2': {
    fontSize: 'section',
    textTransform: 'uppercase',
  },

  'ul, ol': {
    listStyle: 'none',
  },

  'a': {
    color: 'inherit',
  },

  'button': {
    color: 'inherit',

    font: 'inherit',
  },

  'canvas, svg, img': {
    display: 'block',
  },

  'img': {
    '-webkit-user-drag': 'none',
  },

  'canvas': {
    position: 'absolute',
    inset: '0',

    width: '100%',
    height: '100%',
  },

  '::selection': {
    background: 'accent',
    color: 'accentInk',
  },

  ':focus-visible': {
    outline: '3px solid {colors.focus}',
    outlineOffset: '3px',
  },

  // Titles are part of the picture: no text cursor over them and no highlight when you drag. A click on one lands on
  // the section behind it, so sections don't start a selection either. Real text does.
  'main, nav, aside': {
    userSelect: 'none',
  },

  'main': {
    containerType: 'inline-size',
  },

  'main :is(p, dl, a, pre, h3, figcaption, ol li)': {
    userSelect: 'text',
  },

  'h2, [data-lettering]': {
    pointerEvents: 'none',
    userSelect: 'none',
  },

  // A change of outfit is a splat of the new one, see `wear` in stage/wardrobe.ts.
  '::view-transition-old(root), ::view-transition-new(root)': {
    mixBlendMode: 'normal',

    animation: 'none',
  },

  '@media (prefers-reduced-motion: reduce)': {
    'html': {
      scrollBehavior: 'auto',
      scrollSnapType: 'none',
    },

    // Not even a 0.01 ms transition: lettering is measured right after it changes, and would still have its old size.
    '*, *::before, *::after': {
      transitionDuration: '0s!',
      animationDuration: '0.01ms!',
    },
  },
};

const face = (file: string, fontWeight = '400'): FontfaceRule => ({
  src: `url("/fonts/${file}.woff2") format("woff2")`,
  fontWeight,
  fontDisplay: 'swap',
});

/** Open-licence lookalikes of the game's typefaces. */
export const globalFontface = {
  'Archivo Expanded': face('archivo-expanded', '400 900'),
  'Archivo': face('archivo', '400 700'),
  'Zen Dots': face('zen-dots'),
  'Share Tech': face('share-tech'),
};

export const keyframes = {
  // Pointing at a stop repeats its last letter, one at a time.
  stutter: {
    '0%': {
      clipPath: 'inset(-20% 66.67% -20% 0)',
    },

    '50%': {
      clipPath: 'inset(-20% 33.33% -20% 0)',
    },

    '100%': {
      clipPath: 'none',
    },
  },

  spin: {
    to: {
      transform: 'rotate(360deg)',
    },
  },

  arrive: {
    from: {
      transform: 'translateX(100cqw)',
    },
  },
};
