import { pathToFileURL } from 'node:url';

import subsetFont from 'subset-font';

import { WARNING } from '~/content/warning';

interface Cut {
  /** What `splash.css` calls it. */
  readonly family: string;
  readonly file: string;
  readonly weight: number;
  /** All it has to be able to write. */
  readonly words: string;
}

const CLIENT = 'dist/client';
const STYLESHEET = /<link rel="stylesheet" href="([^"]+)">/;

/** The first thing in the page. It has its own styles, so that it doesn't have to wait for these. */
const SPLASH_END = '</dialog>';

/** The fonts of the page with nothing but the letters of the warning in them: small enough to come with it. */
const SPLASH_FONTS: readonly Cut[] = [
  { family: 'Splash Title', file: 'archivo-expanded', weight: 700, words: WARNING.title },
  { family: 'Splash Text', file: 'archivo', weight: 400, words: WARNING.text },
];

async function cutFont({ family, file, weight, words }: Cut): Promise<string> {
  const whole = Buffer.from(await Bun.file(`${CLIENT}/fonts/${file}.woff2`).arrayBuffer());
  const cut = await subsetFont(whole, words, { targetFormat: 'woff2', variationAxes: { wght: weight } });
  const source = `url(data:font/woff2;base64,${cut.toString('base64')}) format("woff2")`;

  return `@font-face{font-family:"${family}";font-weight:${weight};font-display:block;src:${source}}`;
}

/**
 * Puts the styles into the page: the fonts of the splash in front of it, and the stylesheet right behind. There is only
 * one page, so a file of its own would just be one more thing to wait for.
 */
async function inlineStyles(html: string): Promise<string> {
  const [link, href] = html.match(STYLESHEET) ?? [];

  if (!link) throw new Error('The page has no stylesheet');

  if (!html.includes(SPLASH_END)) throw new Error('The page has no splash');

  const styles = await Bun.file(`${CLIENT}${href}`).text();
  const fonts = await Promise.all(SPLASH_FONTS.map(cutFont));

  return html
    .replace(link, `<style>${fonts.join('')}</style>`)
    .replace(SPLASH_END, () => `${SPLASH_END}<style>${styles}</style>`);
}

/** Renders the one page there is into the client build, so the server only ever sends files. */
const { handleRequest } = await import(pathToFileURL('dist/server/server.js').href);
const response: Response = await handleRequest(new Request('http://localhost/', { headers: { accept: 'text/html' } }));

if (!response.ok) throw new Error(`Prerender failed with ${response.status}`);

await Bun.write(`${CLIENT}/index.html`, await inlineStyles(await response.text()));
