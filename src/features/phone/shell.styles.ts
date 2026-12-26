import { css } from 'styled-system/css';

export const shell = css({
  position: 'absolute',
  inset: '0',

  width: '100%',
  height: '100%',
});

export const shellFill = css({ fill: 'phone.shell' });
export const stripeFill = css({ fill: 'phone.stripe' });
export const lineFill = css({ fill: 'phone.line' });

export const lineStroke = css({
  fill: 'none',
  stroke: 'phone.line',
  strokeWidth: '3',
});

export const outline = css({
  fill: 'none',
  stroke: 'phone.line',
  strokeWidth: '6',
  strokeLinejoin: 'round',
});
