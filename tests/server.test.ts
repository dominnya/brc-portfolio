import { expect, test } from 'bun:test';

import { respond } from '~/server/respond';

import type { SiteFile } from '~/server/files';

const page: SiteFile = {
  path: '/',
  headers: { 'content-type': 'text/html', 'etag': '"v1"' },
  bodies: [
    { encoding: 'br', bytes: new Uint8Array([1]) },
    { encoding: 'identity', bytes: new Uint8Array([1, 2, 3]) },
  ],
};

const site = new Map([[page.path, page]]);

const get = (path: string, headers: Record<string, string> = {}): Response =>
  respond(site, new Request(`http://localhost${path}`, { headers }));

test('sends the smallest version the browser takes', async () => {
  const small = get('/', { 'accept-encoding': 'gzip, br' });

  expect(small.headers.get('content-encoding')).toBe('br');
  expect(await get('/').bytes()).toHaveLength(3);
});

test('sends nothing the browser already has', () => {
  expect(get('/', { 'if-none-match': '"v1"' }).status).toBe(304);
});

test('knows only its own files', () => {
  expect(get('/../package.json').status).toBe(404);
});
