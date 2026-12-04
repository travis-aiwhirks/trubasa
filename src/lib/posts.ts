import { getCollection } from 'astro:content';
import { PROD_URL } from '../data/site';

const isProd = new URL(import.meta.env.SITE).hostname === new URL(PROD_URL).hostname;

export const getPosts = async () =>
  (await getCollection('blog', ({ data }) => (!isProd || !data.draft) && data.pubDate.getTime() <= Date.now())).sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());

export const fmtDate = (d: Date) => d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
