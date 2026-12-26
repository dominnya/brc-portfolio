import { css } from 'styled-system/css';

const group = css.raw({
  display: 'flex',

  color: 'accent',

  fontFamily: 'menu',
  whiteSpace: 'nowrap',
});

/** Links side by side, or one per line next to a text. Either way there is room for three more letters after each. */
export const groups = {
  row: css(group, {
    columnGap: '2.75em',

    marginTop: 'md',
    marginBottom: '-10px',

    fontSize: 'menu',
  }),

  list: css(group, {
    flexDirection: {
      base: 'column',
      _small: 'row',
    },
    alignItems: 'flex-start',
    columnGap: '2.75em',

    paddingRight: {
      base: '2.75em',
      _small: '0',
    },
  }),
};

/** Hovered links stutter like in the game: Sourceeee. The extra letters take no space, so nothing around them moves. */
export const link = css({
  'position': 'relative',

  'display': 'flex',
  'alignItems': 'center',

  'textDecoration': 'none',

  '[data-layout=row] > &': {
    minHeight: '44px',
  },

  '[data-layout=list] > &': {
    minHeight: {
      _small: '44px',
    },
  },

  '_active': {
    color: 'ink',
  },

  '_after': {
    content: 'attr(data-last) attr(data-last) attr(data-last) / ""',
    position: 'absolute',
    left: '100%',

    display: 'none',

    animation: 'stutter 220ms step-end',

    pointerEvents: 'none',
  },

  '&:focus-visible::after': {
    display: 'inline',
  },

  '&:hover::after': {
    _canHover: {
      display: 'inline',
    },
  },
});
