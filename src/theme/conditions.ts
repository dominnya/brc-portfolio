import { OUTFIT_NAMES } from '~/theme/outfits';

import type { OutfitName } from '~/theme/outfits';

/** One condition per outfit, such as `_navi`. */
const outfits = Object.fromEntries(OUTFIT_NAMES.map(name => [name, `[data-theme=${name}] &`])) as Record<
  OutfitName,
  string
>;

/** Desktop first: `_medium` and `_small` take things away as the window narrows. */
export const conditions = {
  ...outfits,
  medium: '@media (max-width: 64rem)',
  small: '@media (max-width: 48rem)',
  /** Low laptop windows, where slides leave out what they can. */
  short: '@media (max-height: 48rem) and (min-width: 48.01rem)',
  still: '@media (prefers-reduced-motion: reduce)',
  moving: '@media (prefers-reduced-motion: no-preference)',
  canHover: '@media (hover: hover)',
  js: 'html.js &',
  noJs: 'html:not(.js) &',
  noLiquid: 'html:not(.has-liquid) &',
  current: '&[aria-current]',
  on: '&[data-on]',
  tucked: '&[data-down]',
  down: '[data-down] &',
  pressed: '&[aria-pressed="true"]',
};
