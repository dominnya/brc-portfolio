import { css } from 'styled-system/css';

/** The flip phone: up over the hero, tucked into the left margin for the rest of the page. */
export const phone = css({
  '--peek': 'clamp(34px, {spacing.gutter} - 6px, 46px)',
  'position': 'fixed',
  'zIndex': '40',
  'left': 'gutter',
  'bottom': '12px',
  'width': 'phone',
  'height': '464px',
  'transformOrigin': '0 100%',
  'transition': 'transform 520ms {easings.out}',
  '_tucked': {
    transform: {
      base: 'translateX(calc(var(--peek) - {spacing.gutter} - {sizes.phone}))',
      _small: 'translateY(272px) scale(0.66)',
    },
    _hover: {
      transform: {
        base: 'translateX(calc(var(--peek) + 16px - {spacing.gutter} - {sizes.phone}))',
        _small: 'translateY(272px) scale(0.66)',
      },
    },
  },
});

export const shell = css({ position: 'absolute', inset: '0', width: '100%', height: '100%' });
export const shellFill = css({ fill: 'phone.shell' });
export const stripeFill = css({ fill: 'phone.stripe' });
export const lineFill = css({ fill: 'phone.line' });
export const lineStroke = css({ fill: 'none', stroke: 'phone.line', strokeWidth: '3' });
export const outline = css({ fill: 'none', stroke: 'phone.line', strokeWidth: '6', strokeLinejoin: 'round' });

export const screen = css({
  position: 'absolute',
  left: '14px',
  top: '38px',
  display: 'flex',
  flexDirection: 'column',
  width: '220px',
  height: '385px',
  background: 'screen.base',
  color: 'screen.ink',
  clipPath:
    'polygon(48px 0, 174px 0, 100% 24px, 100% calc(100% - 22px), 174px 100%, 46px 100%, 0 calc(100% - 22px), 0 28px)',
  fontFamily: 'menu',
});

export const status = css({
  'flex': 'none',
  'display': 'flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'gap': 'xs',
  'height': '34px',
  'background': 'screen.bar',
  'fontSize': '1rem',
  'lineHeight': '1',
  '& svg': { height: '14px', fill: 'currentColor' },
  '& > *': { _down: { visibility: { base: 'hidden', _small: 'visible' } } },
});

export const map = css({
  flex: 'none',
  position: 'relative',
  height: '122px',
  overflow: 'hidden',
  borderBottomRightRadius: '16px',
  boxShadow: '0 0 0 20px {colors.screen.tab}',
  clipPath: 'inset(0 0 -20px 0)',
  background: 'screen.base',
  _down: { visibility: 'hidden' },
  _after: {
    content: '""',
    position: 'absolute',
    inset: '0',
    background:
      'repeating-linear-gradient(transparent 0 3px, color-mix(in srgb, {colors.phone.line} 22%, transparent) 3px 4px)',
  },
});

/** What shows in the margin while the phone is tucked away. */
export const strip = css({
  position: 'absolute',
  right: '0',
  top: '0',
  width: '34px',
  height: '100%',
  background: 'screen.base',
  visibility: 'hidden',
  _down: { visibility: { base: 'visible', _small: 'hidden' } },
});

export const tab = css({
  'flex': 'none',
  'position': 'relative',
  'zIndex': '1',
  'height': '36px',
  '_down': { visibility: 'hidden' },
  '& svg': { width: '100%', height: '100%' },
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
  _down: { visibility: 'hidden' },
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
  '&:is(:hover, :focus-visible, [aria-current])': { background: 'screen.bar' },
  '_focusVisible': { outline: '3px solid {colors.screen.ink}', outlineOffset: '-3px' },
  '_active': { color: 'screen.mark' },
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
  borderRadius: '10px',
  background: 'screen.badge',
  color: 'screen.ink',
  fontSize: '0.75rem',
  lineHeight: '19px',
  textAlign: 'center',
});

export const toggle = css({
  position: 'absolute',
  insetInline: '0',
  top: '0',
  display: { _noJs: 'none' },
  height: { base: '38px', _down: '100%' },
  background: 'none',
  border: '0',
  cursor: 'pointer',
  _focusVisible: { outlineOffset: '0' },
});

export const peek = css({
  display: { base: 'none', _down: { base: 'block', _small: 'none' } },
  position: 'absolute',
  right: '17px',
  top: '50%',
  fontFamily: 'menu',
  fontSize: '0.8125rem',
  lineHeight: '1',
  color: 'screen.ink',
  writingMode: 'vertical-rl',
  transform: 'translateY(-50%)',
  WebkitTextStroke: '4px {colors.phone.line}',
  paintOrder: 'stroke fill',
});
