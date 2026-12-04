import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { getPosts } from '../lib/posts';

export const GET: APIRoute = async ({ site }) =>
  rss({
    title: `${SITE.name} blog`,
    description: SITE.description,
    site: site!,
    items: (await getPosts()).map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.pubDate, link: `/blog/${p.id}/` })),
  });
