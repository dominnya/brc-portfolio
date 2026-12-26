import { css } from 'styled-system/css';

export const map = css({
  position: 'relative',

  flex: 'none',

  height: '76px',
});

/** One column per stop, so the middle of the first and the last one is where the line ends. */
export const line = css({
  position: 'relative',

  display: 'grid',
  gridTemplateColumns: 'repeat(var(--stops), minmax(0, 1fr))',

  _before: {
    content: '""',
    position: 'absolute',
    insetInline: 'calc(50% / var(--stops))',
    top: '19px',

    height: '6px',

    background: 'ink',
  },
});

export const stop = css({ position: 'relative' });

/** The dot, with a target around it that is big enough for a thumb. */
export const link = css({
  'display': 'grid',
  'placeItems': 'center',

  'height': '44px',

  '_before': {
    content: '""',
    position: 'relative',

    width: '18px',
    height: '18px',

    background: 'paper',

    border: '5px solid {colors.ink}',
    borderRadius: '50%',

    transition: 'transform 260ms {easings.out}',
  },

  '&:is(:hover, :focus-visible):not(:active)::before': {
    borderColor: 'accent',

    transform: 'scale(1.35)',
  },

  '_focusVisible': {
    outlineOffset: '-4px',
  },
});

/** Shows at the current stop, and at the one you point at instead. Hollow like the picked line of the outfit menu. */
export const name = css({
  'position': 'absolute',
  'top': '44px',
  'left': '50%',

  'color': 'accent',
  'opacity': '0',

  'fontFamily': 'menu',
  'fontSize': {
    base: 'menu',
    _small: '1.125rem',
  },
  'lineHeight': '1.35',
  'whiteSpace': 'nowrap',

  'transform': 'translateX(-50%)',

  'pointerEvents': 'none',

  'li:first-child > * > &': {
    left: 'calc(50% - 9px)',

    transform: 'none',
  },

  'li:last-child > * > &': {
    left: 'auto',
    right: 'calc(50% - 9px)',

    transform: 'none',
  },

  'a:is(:hover, :focus-visible) > &': {
    opacity: '1',
  },

  'a[aria-current] > &': {
    WebkitTextFillColor: '{colors.paper}',
    WebkitTextStroke: '3px {colors.accent}',
    paintOrder: 'stroke fill',
  },

  'ol:not(:has(a:is(:hover, :focus-visible))) a[aria-current] > &': {
    opacity: '1',
  },
});

/** A column as wide as a stop's, so a step along the line is exactly its own width. */
export const here = css({
  position: 'absolute',
  zIndex: '1',
  top: '0',
  left: '0',

  display: 'grid',
  placeItems: 'center',

  width: 'calc(100% / var(--stops))',
  height: '44px',

  transform: 'translateX(calc(var(--at) * 100%))',
  transition: 'transform 520ms {easings.out}',

  pointerEvents: 'none',
});

/** The monorail again, 44 px long. */
export const train = css({
  width: {
    base: '46px',
    _small: '38px',
  },
  height: '22px',

  backgroundImage:
    'linear-gradient(90deg, transparent 22%, {colors.train.glass} 22% 40%, transparent 40% 60%, {colors.train.glass} 60% 78%, transparent 78%), linear-gradient({colors.train.livery} 0 22%, {colors.train.shell} 22% 68%, {colors.train.livery} 68% 88%, {colors.train.rust} 88%)',
  backgroundPosition: '0 7px, 0 0',
  backgroundSize: '100% 6px, 100% 100%',
  backgroundRepeat: 'no-repeat',

  clipPath: 'polygon(16% 0, 84% 0, 100% 62%, 100% 100%, 0 100%, 0 62%)',
});
