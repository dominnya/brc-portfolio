import { css } from 'styled-system/css';

/** Shows the paint. Its plain colour is the fallback without WebGL. */
export const paintWindow = css.raw({
  position: 'relative',

  overflow: 'hidden',

  background: 'liquid.1',
});

/**
 * One screen of the page, which snaps from slide to slide (see `html` in `theme/global.ts`). A slide with more on it than
 * fits just gets longer, and so does every slide on phones.
 */
export const slide = css.raw({
  minHeight: {
    base: '100svh',
    _small: 'auto',
  },

  paddingTop: {
    base: 'slideTop',
    _small: '2xl',
  },
  paddingBottom: {
    base: 'slideEnd',
    _small: '2xl',
  },

  scrollSnapAlign: 'start',
  scrollSnapStop: 'always',
});

/** For screen readers only. */
export const spoken = css({
  position: 'absolute',

  width: '1px',
  height: '1px',
  overflow: 'hidden',

  clipPath: 'inset(50%)',

  whiteSpace: 'nowrap',
});

/** Only makes sense once scripts run. */
export const needsJs = css.raw({
  _noJs: {
    display: 'none',
  },
});

export const lead = css.raw({
  maxWidth: '40ch',

  marginTop: 'md',

  fontSize: 'lg',
  lineHeight: '1.45',
});

const flare = {
  content: '""',
  position: 'absolute',

  width: 'var(--radii-tab)',
  height: 'var(--radii-tab)',
} as const;

const curve = (corner: string) =>
  `radial-gradient(circle at ${corner} 0, transparent calc({radii.tab} - 0.5px), {colors.paper} {radii.tab})` as const;

/** The curve where a tab grows out of a panel, on its left and on its right. */
export const flareLeft = css.raw({
  ...flare,

  right: 'calc(100% - 1px)',

  background: curve('0'),
});

export const flareRight = css.raw({
  ...flare,

  left: 'calc(100% - 1px)',

  background: curve('100%'),
});

/** A name tag growing out of a panel. */
export const speaker = css.raw({
  position: 'absolute',
  bottom: 'calc(100% - 1px)',

  paddingTop: 'xs',
  paddingInline: 'lg',

  background: 'paper',

  borderRadius: '{radii.tab} {radii.tab} 0 0',

  fontFamily: 'body',
  fontSize: 'lg',
  lineHeight: '1.3',
  whiteSpace: 'nowrap',

  _before: {
    ...flareLeft,

    bottom: '0',
  },

  _after: {
    ...flareRight,

    bottom: '0',
  },
});
