import { getCollection } from 'astro:content';
import { articlePath, slugFromId } from '../lib/content';
import { text } from '../lib/llms';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;'), site = 'https://blog.vybase.in';
export async function GET() {
  const articles = await getCollection('articles', ({ data }) => !data.draft), one = (page: string, image: string) => `<url><loc>${site}${page}</loc><image:image><image:loc>${site}${esc(image)}</image:loc></image:image></url>`;
  return text(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${articles.map((a) => one(articlePath(a.id), `/images/articles/${slugFromId(a.id)}-cover.png`)).join('')}${one('/founder/', '/images/hamza-ali.jpg')}</urlset>`, 'application/xml');
}
