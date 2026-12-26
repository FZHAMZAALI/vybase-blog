import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { slugFromId, sortByDateDesc } from '../../lib/content';

export async function GET(context) {
  const entries = sortByDateDesc(
    await getCollection('changelog', ({ data }) => !data.draft),
  );

  return rss({
    title: 'Vybase Changelog',
    description: 'Product changelog for Vybase: Database, Auth, Storage, MCP, CLI, SDKs, and Console.',
    site: context.site,
    items: entries.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.pubDate,
      link: `/changelog#${slugFromId(entry.id)}`,
      categories: [...entry.data.types, ...entry.data.areas],
    })),
    customData: '<language>en-in</language><copyright>© 2026 Zyvraon Terminals Pvt Ltd</copyright>',
    trailingSlash: false,
  });
}
