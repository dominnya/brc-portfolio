import type { SiteFile } from '~/server/files';

const accepts = (request: Request, encoding: string): boolean =>
  encoding === 'identity' || (request.headers.get('accept-encoding') ?? '').includes(encoding);

/** Answers a request with the smallest version of a file that the browser takes. */
export function respond(site: ReadonlyMap<string, SiteFile>, request: Request): Response {
  const file = site.get(new URL(request.url).pathname);

  if (!file) return new Response('Not found', { status: 404 });

  if (request.headers.get('if-none-match') === file.headers.etag) {
    return new Response(null, { status: 304, headers: file.headers });
  }

  const { encoding, bytes } = file.bodies.find(body => accepts(request, body.encoding))!;

  return new Response(bytes, {
    headers: { ...file.headers, ...(encoding !== 'identity' && { 'content-encoding': encoding }) },
  });
}
