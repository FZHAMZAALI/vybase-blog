import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

/** When each article was last changed, for the sitemap. */
const dir = new URL('./src/content/articles/', import.meta.url);
const changed = Object.fromEntries(readdirSync(dir).map((f) => { const s = readFileSync(new URL(f, dir), 'utf8'); return [`/articles/${f.replace(/\.mdx?$/, '')}/`, new Date(/^updatedDate:\s*(\S+)/m.exec(s)?.[1] ?? /^pubDate:\s*(\S+)/m.exec(s)[1]).toISOString()]; }));

export default defineConfig({
  site: 'https://blog.vybase.in',
  output: 'static',
  trailingSlash: 'always',
  integrations: [mdx(), sitemap({ serialize: (item) => ({ ...item, ...(changed[new URL(item.url).pathname] ? { lastmod: changed[new URL(item.url).pathname] } : {}) }) })],
  markdown: {
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
  },
});
