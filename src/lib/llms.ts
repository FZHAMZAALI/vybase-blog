import { getCollection } from 'astro:content';
import { articlePath, slugFromId, sortByDateDesc } from './content';

/** What AI search and assistants read. Made from the articles themselves, so that it can't fall behind them. */
export async function llms(full: boolean): Promise<string> {
  const articles = sortByDateDesc(await getCollection('articles', ({ data }) => !data.draft)), changes = sortByDateDesc(await getCollection('changelog', ({ data }) => !data.draft)), at = (p: string) => `https://blog.vybase.in${p}`, day = (d: Date) => d.toISOString().slice(0, 10);
  const head = `# Vybase Blog

> Guides, launches and the changelog of Vybase, the backend and hosting for apps built with AI: sign-in, database, files, functions, hosting, email, payments and a remote MCP server.

- Maker: Vybase Platforms (https://vybase.in/company/), called Zyvraon Terminals until 31 December 2026. Founder: Hamza Ali (@fzhamzaali), Gorakhpur, India.
- Product: https://vybase.in · Prices: https://vybase.in/pricing/ · Documentation: https://docs.vybase.in · Console: https://console.vybase.in · MCP server: https://api.vybase.in/mcp
- Contact: support@vybase.in
`;
  const list = `## Articles\n\n${articles.map((a) => `- [${a.data.title}](${at(articlePath(a.id))}): ${a.data.description}`).join('\n')}`;
  if (!full) return `${head}\n${list}\n\n## More\n\n- [Changelog](${at('/changelog/')})\n- [All articles in one file](${at('/llms-full.txt')})\n- [RSS](${at('/rss.xml')})\n`;
  return `${head}\n${articles.map((a) => `## ${a.data.title}\n\nURL: ${at(articlePath(a.id))}\nPublished: ${day(a.data.pubDate)}${a.data.updatedDate ? ` · Updated: ${day(a.data.updatedDate)}` : ''} · Author: ${a.data.author}\n${a.data.points.length ? `\nIn short:\n${a.data.points.map((x) => `- ${x}`).join('\n')}\n` : ''}\n${(a.body ?? '').replace(/^## /gm, '### ').trim()}\n${a.data.faq.map((f) => `\n**${f.q}** ${f.a}`).join('\n')}`).join('\n\n---\n\n')}\n\n---\n\n## Changelog\n\n${changes.map((c) => `- ${day(c.data.pubDate)}: [${c.data.title}](${at(`/changelog/#${slugFromId(c.id)}`)}). ${c.data.whatsNew}`).join('\n')}\n`;
}
export const text = (body: string, type = 'text/plain') => new Response(body, { headers: { 'content-type': `${type}; charset=utf-8` } });
