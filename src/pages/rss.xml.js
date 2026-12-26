import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { slugFromId, sortByDateDesc } from '../lib/content';

export async function GET(context) {
  const articles = sortByDateDesc(
    await getCollection('articles', ({ data }) => !data.draft),
  );

  return rss({
    title: 'Vybase Blog',
    description: 'Official Vybase newsroom, engineering blog, and product updates.',
    site: context.site,
    items: articles.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: article.data.pubDate,
      link: `/articles/${slugFromId(article.id)}`,
      categories: [article.data.category],
    })),
    customData: '<language>en-in</language><copyright>© 2026 Zyvraon Terminals Pvt Ltd</copyright>',
    trailingSlash: false,
  });
}
