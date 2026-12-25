import { defineConfig } from '@pandacss/dev';

import { conditions } from '~/theme/conditions';
import { globalCss, globalFontface, keyframes } from '~/theme/global';
import { semanticTokens, staticTokens } from '~/theme/tokens';

export default defineConfig({
  presets: ['@pandacss/preset-base'],
  include: ['./src/**/*.{ts,tsx}'],
  outdir: 'styled-system',
  preflight: false,
  minify: process.env.NODE_ENV === 'production',
  optimize: { removeUnusedTokens: true, removeUnusedKeyframes: true },
  conditions: { extend: conditions },
  globalCss,
  globalFontface,
  theme: { tokens: staticTokens, semanticTokens, keyframes },
});
