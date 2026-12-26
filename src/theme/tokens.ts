import { DEFAULT_OUTFIT, OUTFIT_NAMES, OUTFITS } from '~/theme/outfits';
import { SPOT } from '~/theme/spot';
import { TRAIN } from '~/theme/train';

import type { Outfit } from '~/theme/outfits';

type Values = Readonly<Record<string, string>>;

/** Wraps plain values the way Panda wants them. */
const tokens = (values: Values): Record<string, { value: string }> =>
  Object.fromEntries(Object.entries(values).map(([name, value]) => [name, { value }]));

/** One semantic token per colour: the default outfit is the base, every other outfit overrides it. */
const themed = (pick: (outfit: Outfit) => Values): Record<string, { value: Values }> =>
  Object.fromEntries(
    Object.keys(pick(OUTFITS[DEFAULT_OUTFIT])).map(name => [
      name,
      {
        value: Object.fromEntries(
          OUTFIT_NAMES.map(outfit => [
            outfit === DEFAULT_OUTFIT ? 'base' : `_${outfit}`,
            pick(OUTFITS[outfit])[name] ?? '',
          ])
        ),
      },
    ])
  );

export const staticTokens = {
  colors: { train: tokens(TRAIN), spot: tokens(SPOT) },
  fonts: tokens({
    display: '"Archivo Expanded", "Arial Black", sans-serif',
    body: '"Share Tech", "DIN Alternate", sans-serif',
    menu: '"Zen Dots", "Share Tech", sans-serif',
    read: '"Archivo", "Helvetica Neue", Arial, sans-serif',
    code: 'ui-monospace, "Cascadia Mono", Consolas, monospace',
  }),
  fontSizes: tokens({
    sm: '0.9375rem',
    md: '1.0625rem',
    lg: '1.25rem',
    menu: 'clamp(1.125rem, 0.9vw + 0.6rem, 1.5rem)',
    line: 'clamp(1.375rem, 1.3vw + 0.85rem, 2rem)',
    title: 'clamp(1.5rem, 1.6vw + 0.75rem, 2.25rem)',
    section: 'min(clamp(3rem, 6vw + 0.5rem, 6.5rem), 12svh)',
  }),
  spacing: tokens({
    '2xs': '4px',
    'xs': '8px',
    'sm': '12px',
    'md': '16px',
    'lg': '24px',
    'xl': '40px',
    '2xl': '64px',
    '3xl': '96px',
    '4xl': '144px',
    'gutter': 'clamp(16px, 4vw, 56px)',
    // The space above and below a slide grows with the screen. The top always clears the outfit bar.
    'slideTop': 'clamp(64px, 9svh, 128px)',
    'slideEnd': 'clamp(24px, 6svh, 96px)',
  }),
  sizes: tokens({ wrap: '1360px', phone: '248px' }),
  radii: tokens({ corner: '26px', tab: '18px' }),
  easings: tokens({ out: 'cubic-bezier(0.16, 1, 0.3, 1)' }),
};

export const semanticTokens = {
  colors: {
    ...themed(({ page }) => page),
    liquid: themed(({ paints }) => Object.fromEntries(paints.map((paint, index) => [String(index + 1), paint]))),
    phone: themed(({ phone }) => phone),
    screen: themed(({ screen }) => screen),
  },
};
