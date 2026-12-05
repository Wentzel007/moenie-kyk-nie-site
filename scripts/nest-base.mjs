/**
 * Astro prefixes URLs with /moeniekyknie but writes files at the root of dist/.
 * Cloudflare receives the full path (/moeniekyknie/...), so the files have to
 * sit in that folder. This runs after `astro build`.
 *
 * dist/
 *   _redirects          workers.dev "/" -> /moeniekyknie/  (soulnine.app/ never hits this Worker)
 *   404.html            used by Wrangler's not_found_handling
 *   moeniekyknie/       the site
 */
import { copyFile, mkdir, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

const dist = path.resolve('dist');
const staging = path.resolve('dist-base-staging');
const nested = path.join(dist, 'moeniekyknie');

await rm(staging, { recursive: true, force: true });
await rename(dist, staging);
await mkdir(dist, { recursive: true });
await rename(staging, nested);
await rm(path.join(nested, '_redirects'), { force: true });

await writeFile(
  path.join(dist, '_redirects'),
  [
    '# Bare workers.dev address. The soulnine.app route is only /moeniekyknie*, so "/" on that zone never reaches this file.',
    '/ /moeniekyknie/ 302',
    '',
  ].join('\n'),
);

await copyFile(path.join(nested, '404.html'), path.join(dist, '404.html'));
console.log('Nested the site at dist/moeniekyknie/.');
