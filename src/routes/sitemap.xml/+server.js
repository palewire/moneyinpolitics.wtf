import { dictionary } from '../../lib/server/data.js';
import { slugify } from '../../lib/slugify.js';

export const prerender = true;

export const GET = () => {
  const paths = ['/', '/about/', ...dictionary.map((entry) => `/${slugify(entry.word)}/`)];
  const urls = paths
    .map((path) => `<url><loc>https://moneyinpolitics.wtf${path}</loc></url>`)
    .join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?> <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
  );
};
