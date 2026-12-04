import { SITE, FOUNDER, LINKS, PILLARS, PROD_URL } from '../data/site';

const abs = (path: string) => new URL(path, PROD_URL).href;

export const ids = {
  org: abs('/#organization'),
  website: abs('/#website'),
  person: abs('/about/#garrett-truman'),
};

const area = { '@type': 'City', name: SITE.city, containedInPlace: { '@type': 'State', name: SITE.state } };

export function baseGraph() {
  return [
    {
      '@type': 'WebSite',
      '@id': ids.website,
      url: abs('/'),
      name: SITE.name,
      description: SITE.description,
      inLanguage: 'en-US',
      publisher: { '@id': ids.org },
    },
    {
      '@type': ['Organization', 'AccountingService'],
      '@id': ids.org,
      name: SITE.name,
      alternateName: `${SITE.name} ${SITE.descriptor}`,
      legalName: SITE.legalName,
      url: abs('/'),
      logo: abs('/logo.png'),
      image: abs('/og.jpg'),
      slogan: SITE.tagline,
      description: SITE.description,
      telephone: SITE.phoneE164,
      email: SITE.email,
      address: { '@type': 'PostalAddress', addressLocality: SITE.city, addressRegion: SITE.region, addressCountry: 'US' },
      areaServed: area,
      founder: { '@id': ids.person },
      sameAs: [LINKS.linkedin],
      knowsAbout: ['Accounting', 'CFO services', 'Cash flow forecasting', 'Financial reporting', 'Budgeting and forecasting'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: SITE.descriptor,
        itemListElement: PILLARS.map((p) => ({ '@type': 'Offer', itemOffered: { '@id': abs(`${p.href}#service`) } })),
      },
    },
    {
      '@type': 'Person',
      '@id': ids.person,
      name: FOUNDER.name,
      honorificSuffix: FOUNDER.suffix,
      jobTitle: FOUNDER.title,
      description: FOUNDER.bio,
      url: abs('/about/'),
      worksFor: { '@id': ids.org },
      hasCredential: { '@type': 'EducationalOccupationalCredential', name: 'Certified Public Accountant', credentialCategory: 'license' },
      knowsAbout: ['Accounting', 'Auditing', 'Financial leadership', 'Cash flow forecasting'],
      sameAs: [FOUNDER.linkedin],
    },
  ];
}

export const serviceNode = (p: { href: string; name: string; summary: string }) => ({
  '@type': 'Service',
  '@id': abs(`${p.href}#service`),
  name: p.name,
  serviceType: p.name,
  description: p.summary,
  url: abs(p.href),
  provider: { '@id': ids.org },
  areaServed: area,
});

export function breadcrumbs(trail: [string, string][]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', '/'], ...trail].map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: abs(path),
    })),
  };
}

export const faqPage = (items: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
});

export const blogPosting = (post: { slug: string; title: string; description: string; pubDate: Date; updatedDate?: Date }) => {
  const url = abs(`/blog/${post.slug}/`);
  return {
    '@type': 'BlogPosting',
    '@id': `${url}#post`,
    headline: post.title,
    description: post.description,
    datePublished: post.pubDate.toISOString(),
    dateModified: (post.updatedDate ?? post.pubDate).toISOString(),
    author: { '@id': ids.person },
    publisher: { '@id': ids.org },
    image: abs('/og.jpg'),
    inLanguage: 'en-US',
    mainEntityOfPage: { '@id': `${url}#webpage` },
  };
};
