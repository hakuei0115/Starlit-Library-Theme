import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { readFile, rm } from 'node:fs/promises';
import * as pagefind from 'pagefind';

// Pagefind also writes its ready-made search interface and a highlighter. The theme has its own
// interface, so these are never loaded; leaving them out saves about 0.5 MB in `dist`.
const UNUSED = [
  'pagefind-ui.js',
  'pagefind-ui.css',
  'pagefind-modular-ui.js',
  'pagefind-modular-ui.css',
  'pagefind-component-ui.js',
  'pagefind-component-ui.css',
  'pagefind-highlight.js',
];

/**
 * Builds the search index after `astro build`, so any host that runs the normal build
 * command gets search without extra steps.
 *
 * Only pages that contain a `data-pagefind-body` element are indexed; the article layout
 * adds it (see src/layouts/BlogPostLayout.astro). With `search.enabled` set to false the
 * header has no search button, and then no index is built.
 *
 * @type {import('astro').AstroIntegration}
 */
export default {
  name: 'starlit-pagefind',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      const root = fileURLToPath(dir);
      const home = await readFile(join(root, 'index.html'), 'utf8').catch(() => '');
      if (!home.includes('data-search-open')) {
        logger.info('Search is turned off, so no index was built.');
        return;
      }
      const { index, errors: createErrors } = await pagefind.createIndex({});
      if (!index) {
        logger.warn(`Search index not built: ${createErrors.join(' ')}`);
        return;
      }
      try {
        const { page_count, errors } = await index.addDirectory({ path: root });
        if (errors.length) logger.warn(errors.join(' '));
        if (!page_count) {
          logger.info('No pages are marked for search, so no index was built.');
          return;
        }
        const output = join(root, 'pagefind');
        const written = await index.writeFiles({ outputPath: output });
        await Promise.all(UNUSED.map((name) => rm(join(output, name), { force: true })));
        if (written.errors.length) logger.warn(written.errors.join(' '));
        else logger.info(`Search index built (${page_count} pages scanned).`);
      } finally {
        await pagefind.close();
      }
    },
  },
};
