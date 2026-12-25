import { config } from '~/server/config';
import { loadSite } from '~/server/files';
import { respond } from '~/server/respond';

const site = await loadSite(config.root);
const server = Bun.serve({ port: config.port, fetch: request => respond(site, request) });

console.info(`brc-portfolio: ${site.size} files on ${server.url}`);
