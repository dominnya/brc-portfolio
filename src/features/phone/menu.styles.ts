import { css } from 'styled-system/css';

export const tab = css({
  'position': 'relative',
  'zIndex': '1',

  'flex': 'none',

  'height': '36px',

  '_down': {
    visibility: 'hidden',
  },

  '& svg': {
    width: '100%',
    height: '100%',
  },
});

export const tabFill = css({ fill: 'screen.tab' });
export const barFill = css({ fill: 'screen.bar' });
export const markFill = css({ fill: 'screen.mark' });

export const tabLabel = css({
  position: 'absolute',
  inset: '6px 12px 0 72px',

  fontStyle: 'italic',
  fontSize: '0.9375rem',
  lineHeight: '28px',
  whiteSpace: 'nowrap',
});

export const list = css({
  flex: '1',

  paddingTop: '2xs',

  background:
    'repeating-linear-gradient(transparent 0 3px, color-mix(in srgb, {colors.phone.line} 35%, transparent) 3px 5px)',

  _down: {
    visibility: 'hidden',
  },
});

/** A row that bulges left when it is picked. */
export const row = css({
  'position': 'relative',

  'display': 'flex',
  'alignItems': 'center',
  'gap': 'sm',

  'height': '36px',

  'marginLeft': 'md',
  'paddingLeft': 'md',

  'borderRadius': '22px 0 0 22px',

  'fontSize': '0.875rem',
  'textDecoration': 'none',

  '&:is(:hover, :focus-visible, [aria-current])': {
    background: 'screen.bar',
  },

  '_focusVisible': {
    outline: '3px solid {colors.screen.ink}',
    outlineOffset: '-3px',
  },

  '_active': {
    color: 'screen.mark',
  },

  '&[aria-current]::after': {
    content: '""',
    position: 'absolute',
    right: '12px',
    top: 'calc(50% - 7px)',

    width: '9px',
    height: '14px',

    background: 'screen.mark',

    clipPath: 'polygon(0 0, 100% 50%, 0 100%)',
  },

  '& svg': {
    width: '21px',
    height: '21px',

    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '2.2',
    strokeLinejoin: 'round',
    strokeLinecap: 'round',
  },
});

export const badge = css({
  minWidth: '24px',

  paddingInline: 'xs',

  background: 'screen.badge',
  color: 'screen.ink',

  borderRadius: '10px',

  fontSize: '0.75rem',
  lineHeight: '19px',
  textAlign: 'center',
});
