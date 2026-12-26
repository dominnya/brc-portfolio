import { css } from 'styled-system/css';

import { needsJs } from '~/components/shared.styles';

export const meter = css(needsJs, {
  position: 'fixed',
  zIndex: '45',
  top: '0',
  left: '0',

  display: {
    _small: 'none',
  },

  width: '248px',

  paddingTop: 'sm',
  paddingInline: 'lg',
  paddingBottom: 'md',

  background: 'paper',

  borderBottomRightRadius: 'corner',

  fontFamily: 'menu',
  fontSize: '0.8125rem',
  lineHeight: '1.4',

  transform: 'translateY(-110%)',
  transition: 'transform 420ms {easings.out}',

  pointerEvents: 'none',

  _on: {
    transform: 'none',
  },
});

export const trickName = css({
  overflow: 'hidden',

  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});

export const trickCount = css({
  color: 'accent',

  fontStyle: 'italic',
  fontSize: '1.0625rem',
});

export const track = css({
  position: 'relative',

  height: '12px',

  marginTop: '2xs',

  background: 'rule',

  clipPath: 'polygon(0 0, 100% 0, calc(100% - 10px) 100%, 0 100%)',
});

export const fill = css({
  position: 'absolute',
  inset: '0',

  background:
    'repeating-linear-gradient(115deg, {colors.liquid.2} 0 14px, {colors.liquid.1} 14px 18px, {colors.liquid.3} 18px 30px, {colors.liquid.5} 30px 34px, {colors.liquid.4} 34px 46px, {colors.liquid.1} 46px 52px)',

  transformOrigin: '0 50%',
});
