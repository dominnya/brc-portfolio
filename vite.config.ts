import panda from '@pandacss/vite';
import solid from '@solidjs/vite-plugin';
import { defineConfig } from 'vite';

export default defineConfig({
  // `transform` turns every css() call into its class names at build time, so no styling code reaches the browser.
  plugins: [panda({ transform: true }), solid({ start: { clientSetup: './src/client-setup.ts' }, ssr: true })],
  resolve: { tsconfigPaths: true },
});
