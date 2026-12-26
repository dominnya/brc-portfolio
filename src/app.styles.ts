import { css } from 'styled-system/css';

/** The first thing a keyboard reaches. It stays out of sight until then. */
export const skip = css({
  position: 'fixed',
  zIndex: '60',
  top: 'sm',
  left: 'sm',

  paddingBlock: 'sm',
  paddingInline: 'md',

  background: 'accent',
  color: 'accentInk',

  transform: 'translateY(-200%)',

  _focus: {
    transform: 'none',
  },
});
