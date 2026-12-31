export const ARTICLE_CATEGORIES = ['Launch', 'News', 'Feature', 'Engineering', 'Guides'] as const;
export const CHANGELOG_TYPES = ['New', 'Improved', 'Beta', 'Breaking', 'Security'] as const;
export const CHANGELOG_AREAS = ['Database', 'Auth', 'Storage', 'MCP', 'CLI', 'SDKs', 'Console', 'Payments', 'Hosting'] as const;

export type ArticleCategory = (typeof ARTICLE_CATEGORIES)[number];
export type ChangelogType = (typeof CHANGELOG_TYPES)[number];
export type ChangelogArea = (typeof CHANGELOG_AREAS)[number];

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function isoDate(date: Date): string {
  return date.toISOString();
}

export function readingTime(body: string | undefined): string {
  const words = (body ?? '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 220));
  return `${minutes} min read`;
}

export function slugFromId(id: string): string {
  return id.replace(/\.(md|mdx)$/i, '');
}

export function sortByDateDesc<T extends { data: { pubDate: Date } }>(entries: T[]): T[] {
  return [...entries].sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Addresses end with a slash: that is how the server answers, so no link goes over a redirect. */
export const articlePath = (id: string) => `/articles/${slugFromId(id)}/`;
export const artPath = (id: string) => `/images/art/${slugFromId(id)}.svg`;
export const ROLE = 'Founder & CEO, Vybase Platforms';
