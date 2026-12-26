import { css } from 'styled-system/css';

/** The part of the wall above the stripes. They overlap a little, so no gap shows between them. */
const coatHeight = 'calc(var(--wall) - var(--livery) + 6 * var(--unit))';

/** A box as wide as a car without its cab. */
const coach = {
  'position': 'absolute',
  'top': '0',
  'left': '0',

  'width': 'var(--car)',

  '[data-cab=front] &': {
    left: 'var(--nose)',
  },
} as const;

/** The rubber bellows reach over to the next car. */
export const shell = css({
  'position': 'relative',

  'li:not(:last-child) > &': {
    _after: {
      content: '""',
      position: 'absolute',
      top: 'calc(var(--roof) + 20 * var(--unit))',
      left: '100%',

      width: 'var(--gap)',
      height: 'calc(var(--wall) - 50 * var(--unit))',

      background:
        'repeating-linear-gradient(90deg, {colors.train.rubber} 0 8%, {colors.train.fold} 8% 17%, {colors.train.rubber} 17% 25%)',
    },
  },
});

export const roof = css({
  'display': 'flex',
  'justifyContent': 'space-around',
  'alignItems': 'center',

  'height': 'var(--roof)',

  'background':
    'linear-gradient({colors.train.rust} 0 2px, {colors.train.shine} 2px 5px, transparent 5px calc(100% - 3px), {colors.train.rust} calc(100% - 3px)), linear-gradient(90deg, {colors.train.rust} 0 3px, transparent 3px calc(50% - 1px), {colors.train.rust} calc(50% - 1px) calc(50% + 1px), transparent calc(50% + 1px) calc(100% - 3px), {colors.train.rust} calc(100% - 3px)), {colors.train.livery}',

  '[data-cab=front] > &': {
    clipPath: 'polygon(calc(166 * var(--unit)) 0, 100% 0, 100% 100%, calc(86 * var(--unit)) 100%)',
  },

  '[data-cab=back] > &': {
    clipPath: 'polygon(0 0, calc(100% - 166 * var(--unit)) 0, calc(100% - 86 * var(--unit)) 100%, 0 100%)',
  },
});

export const roofHatch = css({ height: '58%' });

export const wall = css({
  position: 'relative',

  height: 'var(--wall)',
});

/** Its plain colour is the fallback without WebGL. */
export const paint = css({
  ...coach,

  height: coatHeight,
  overflow: 'hidden',

  background: 'liquid.1',
});

/** Mirrored on every other car, so neighbours don't look sprayed with the same stencil. */
export const coat = css({
  'position': 'absolute',
  'top': '0',
  'left': '0',

  'width': '100%',
  'height': coatHeight,
  'overflow': 'visible',

  'pointerEvents': 'none',

  'li:nth-child(even) &, [data-cab=back] &': {
    transform: 'scaleX(-1)',
  },
});

export const side = css({
  fill: 'train.shell',
  fillRule: 'evenodd',
  stroke: 'train.line',
  strokeWidth: '2px',
  vectorEffect: 'non-scaling-stroke',
});

export const edge = css({
  fill: 'none',
  stroke: 'liquid.1',
  strokeWidth: '6px',
  vectorEffect: 'non-scaling-stroke',
});

/** Two thin stripes, a wide one that carries the sign, and the sill. */
export const livery = css({
  position: 'absolute',
  insetInline: '-1px',
  bottom: '0',

  height: 'var(--livery)',

  background:
    'linear-gradient({colors.train.shell} 0 4%, {colors.train.livery} 4% 8%, {colors.train.shell} 8% 12%, {colors.train.livery} 12% 19%, {colors.train.shell} 19% 26%, {colors.train.livery} 26% 62%, {colors.train.shell} 62% 82%, {colors.train.shade} 82% 86%, {colors.train.rust} 86% 88%, {colors.train.shine} 88% 91%, {colors.train.livery} 91% 98%, {colors.train.rust} 98%)',

  borderInline: '2px solid {colors.train.line}',
});

/** The window of the cab, as slanted as its nose. */
export const cab = css({
  'position': 'absolute',
  'top': '27.6%',
  'left': '0',

  'width': 'var(--nose)',
  'height': '49.2%',

  'pointerEvents': 'none',

  '[data-cab=back] &': {
    left: 'auto',
    right: '0',

    transform: 'scaleX(-1)',
  },
});

export const fittings = css({
  ...coach,

  height: '100%',
});

export const skirt = css({
  position: 'relative',

  width: '100%',
  height: 'var(--skirt)',

  pointerEvents: 'none',
});
