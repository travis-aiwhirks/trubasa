import type { APIRoute } from 'astro';
import { SITE, FOUNDER, PILLARS, INCLUDED, METHOD, PROD_URL } from '../data/site';
import { getPosts } from '../lib/posts';

export const GET: APIRoute = async () => {
  const u = (p: string) => new URL(p, PROD_URL).href;
  const posts = await getPosts();
  const body = `# ${SITE.name} ${SITE.descriptor}

> ${SITE.description}

## Key facts
- Services: ${SITE.descriptor}, delivered as one monthly engagement for one predictable monthly fee
- Led by: ${FOUNDER.display}, ${FOUNDER.title}. ${FOUNDER.bio}
- Clients: owner-operated service-based businesses (contractors and trades, professional services, field service)
- Service area: ${SITE.city}, ${SITE.state} and the surrounding area; remote engagements elsewhere
- Every engagement includes: ${INCLUDED.join('; ')}
- The TruBasa Method: ${METHOD.map((m) => m.name).join(', ')}
- Not offered: tax preparation or tax advice (TruBasa coordinates with the client's tax professional)
- Contact: ${SITE.phone}, ${SITE.email}

## Pages
- [${SITE.descriptor}](${u('/services/')}): overview of the monthly engagement
${PILLARS.map((p) => `- [${p.name}](${u(p.href)}): ${p.summary}`).join('\n')}
- [The TruBasa Method](${u('/the-trubasa-method/')}): the four-step path to financial clarity
- [About](${u('/about/')}): ${FOUNDER.display}
- [FAQ](${u('/faq/')}): what CFO services are, what is included, cost and how to start
- [${SITE.cta}](${u('/contact/')})
- [Blog](${u('/blog/')})
${posts.length ? `\n## Posts\n${posts.map((p) => `- [${p.data.title}](${u(`/blog/${p.id}/`)}): ${p.data.description}`).join('\n')}\n` : ''}`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
