import { HydrationScript } from '@solidjs/web';

import { META } from '~/content/profile';
import { RECALL } from '~/features/splash/showing';
import { Splash } from '~/features/splash/Splash';
import splashStyles from '~/features/splash/splash.css?inline';
import '~/theme/layers.css';
import { OUTFIT_KEY } from '~/stage/wardrobe';
import { DEFAULT_OUTFIT, OUTFIT_NAMES, OUTFITS } from '~/theme/outfits';

import type { JSX } from '@solidjs/web';

/** Runs before the first paint: ?outfit=navi wins, then the last choice, then the default. */
const DRESS = `(root => {
  root.classList.add('js');

  let saved;

  try { saved = localStorage.getItem('${OUTFIT_KEY}'); } catch {}

  const pick = new URLSearchParams(location.search).get('${OUTFIT_KEY}') || saved;

  if (${JSON.stringify(OUTFIT_NAMES)}.includes(pick)) root.dataset.theme = pick;
})(document.documentElement)`;

/** The page around the app. */
export default function Document(props: { readonly children: JSX.Element }): JSX.Element {
  return (
    <html lang="en" data-theme={DEFAULT_OUTFIT}>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{META.title}</title>
        <meta name="description" content={META.description} />
        <meta name="theme-color" content={OUTFITS[DEFAULT_OUTFIT].page.paper} />
        <link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <meta name="apple-mobile-web-app-title" content="dominnya" />
        <link rel="manifest" href="/site.webmanifest" />
        <script innerHTML={DRESS} />
        <script innerHTML={RECALL} />
        <style innerHTML={splashStyles} />
        <HydrationScript />
      </head>
      <body>
        <Splash />
        {props.children}
      </body>
    </html>
  );
}
