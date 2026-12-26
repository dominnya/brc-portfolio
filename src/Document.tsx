import { HydrationScript } from '@solidjs/web';

import { META } from '~/content/profile';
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
        <script innerHTML={DRESS} />
        <HydrationScript />
      </head>
      <body>{props.children}</body>
    </html>
  );
}
