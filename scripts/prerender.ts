import { pathToFileURL } from 'node:url';

const CLIENT = 'dist/client';
const STYLESHEET = /<link rel="stylesheet" href="([^"]+)">/;

/** Puts the stylesheet into the page. There is only one page, so a file of its own would just be one more thing to wait for. */
async function inlineStyles(html: string): Promise<string> {
  const [link, href] = html.match(STYLESHEET) ?? [];

  if (!link) throw new Error('The page has no stylesheet');

  const styles = await Bun.file(`${CLIENT}${href}`).text();

  return html.replace(link, () => `<style>${styles}</style>`);
}

/** Renders the one page there is into the client build, so the server only ever sends files. */
const { handleRequest } = await import(pathToFileURL('dist/server/server.js').href);
const response: Response = await handleRequest(new Request('http://localhost/', { headers: { accept: 'text/html' } }));

if (!response.ok) throw new Error(`Prerender failed with ${response.status}`);

await Bun.write(`${CLIENT}/index.html`, await inlineStyles(await response.text()));
