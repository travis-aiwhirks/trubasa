import type { APIRoute } from 'astro';
import { PROD_URL } from '../data/site';

export const GET: APIRoute = ({ site }) =>
  new Response(
    site!.hostname !== new URL(PROD_URL).hostname
      ? 'User-agent: *\nDisallow: /\n'
      : ['User-agent: *', 'Allow: /', 'Disallow: /contact/thanks/', '', `Sitemap: ${new URL('/sitemap-index.xml', site).href}`, ''].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
