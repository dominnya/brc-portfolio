import { brotliCompressSync, gzipSync } from 'node:zlib';

/** One file of the site, in every encoding worth sending. */
export interface SiteFile {
  readonly path: string;
  readonly headers: Readonly<Record<string, string>>;
  /** Smallest first. */
  readonly bodies: readonly {
    readonly encoding: 'br' | 'gzip' | 'identity';
    readonly bytes: Uint8Array<ArrayBuffer>;
  }[];
}

const TEXT = /^(text\/|image\/svg|application\/(json|javascript))/;

/** Names under /assets carry a hash of their content, and the fonts never change. */
const FOREVER = /^\/(assets|fonts)\//;

/** Leaves the page's own address out of its file name. */
const toPath = (file: string): string => `/${file.replaceAll('\\', '/')}`.replace(/\/index\.html$/, '/');

async function loadFile(root: string, file: string): Promise<SiteFile> {
  const source = Bun.file(`${root}/${file}`);
  const bytes = await source.bytes();
  const path = toPath(file);

  const compressed = TEXT.test(source.type)
    ? [
        { encoding: 'br', bytes: new Uint8Array(brotliCompressSync(bytes)) } as const,
        { encoding: 'gzip', bytes: new Uint8Array(gzipSync(bytes)) } as const,
      ]
    : [];

  return {
    path,
    headers: {
      'content-type': source.type,
      'cache-control': FOREVER.test(path) ? 'public, max-age=31536000, immutable' : 'public, no-cache',
      'etag': `"${Bun.hash(bytes).toString(36)}"`,
      'vary': 'accept-encoding',
      'x-content-type-options': 'nosniff',
    },
    bodies: [...compressed, { encoding: 'identity', bytes }],
  };
}

/** Reads the whole site into memory. It is about a megabyte. */
export async function loadSite(root: string): Promise<ReadonlyMap<string, SiteFile>> {
  const names = await Array.fromAsync(new Bun.Glob('**/*').scan({ cwd: root }));
  const files = await Promise.all(names.map(name => loadFile(root, name)));

  return new Map(files.map(file => [file.path, file]));
}
