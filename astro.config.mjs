// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Brent 2026-12-07: a user tested /sitemap.xml and got a 404 (no redirect on
// Amplify). @astrojs/sitemap only writes sitemap-index.xml and sitemap-0.xml, so
// copy the page list to sitemap.xml after the build. Hard fail if the source
// file is missing.
const sitemapXml = {
  name: 'sitemap-xml-copy',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const out = fileURLToPath(dir);
      copyFileSync(`${out}sitemap-0.xml`, `${out}sitemap.xml`);
    },
  },
};

// Theme: Astro Wellness by Domenico Tenace (MIT), https://github.com/DomeT99/astro-wellness
export default defineConfig({
  site: 'https://blandwebsite.com',
  // /offer/ is noindex, so it stays out of the sitemap.
  integrations: [sitemap({ filter: (page) => !page.endsWith('/offer/') }), sitemapXml],
  vite: {
    css: {
      preprocessorOptions: {
        // Bulma 1.0.4 still uses the legacy Sass if() function.
        scss: {
          silenceDeprecations: ['if-function'],
        },
      },
    },
  },
});
