import { site } from './site';
import { talks } from './media';
import { writing } from './writing';
import type { Product } from './products';
import type { Service } from './services';
import { works, type Work } from './work';

/**
 * Structured data for search engines, built from the same modules that render
 * the pages. Every node points back to the organisation by this one id, which
 * is described in full on the homepage only.
 */
const ORG = 'https://www.technektar.com/#organization';
const org = { '@type': 'Organization', '@id': ORG, name: site.name, url: 'https://www.technektar.com/' };

export function homeGraph(origin: string) {
  const url = `${origin}/`;
  return [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': ORG,
      name: site.name,
      alternateName: 'TechNektar®',
      url,
      logo: `${origin}/logo.jpg`,
      image: `${origin}/logo.jpg`,
      description: site.description,
      slogan: site.tagline,
      email: site.email,
      knowsAbout: site.expertise,
      address: site.addresses.map((a) => ({
        '@type': 'PostalAddress',
        streetAddress: a.street,
        addressLocality: a.locality,
        ...('region' in a ? { addressRegion: a.region } : {}),
        postalCode: a.postalCode,
        addressCountry: a.countryCode,
      })),
      areaServed: 'Worldwide',
      sameAs: site.social.map((s) => s.href),
      brand: { '@type': 'Brand', name: 'neo-fm', url: 'https://www.neo-fm.com' },
    },
    { '@type': 'WebSite', '@id': `${origin}/#website`, url, name: site.name, alternateName: 'technektar.com', publisher: { '@id': ORG }, inLanguage: 'en' },
  ];
}

export const breadcrumbs = (origin: string, trail: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: ([['Home', '']] as [string, string][]).concat(trail).map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${origin}/${path}` })),
});

export const faqPage = (faqs: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const serviceNode = (s: Service, path: string) => ({
  '@type': 'Service',
  name: s.title,
  serviceType: s.name,
  description: s.description,
  url: `https://www.technektar.com/${path}`,
  provider: org,
  areaServed: 'Worldwide',
  hasOfferCatalog: { '@type': 'OfferCatalog', name: s.name, itemListElement: s.offers.map((o) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: o.name, description: o.text } })) },
});

export const productNode = (p: Product, path: string) => ({
  '@type': 'SoftwareApplication',
  name: p.name,
  applicationCategory: p.category,
  description: p.description,
  url: p.cta.href.startsWith('http') ? p.cta.href : `https://www.technektar.com/${path}`,
  publisher: org,
});

export const workNode = (w: Work, origin: string) => ({
  '@type': 'TechArticle',
  name: w.name,
  headline: w.title,
  abstract: w.description,
  url: `${origin}/research/${w.slug}/`,
  ...(w.figure ? { image: `${origin}/${w.figure.src}` } : {}),
  sameAs: w.links.map((l) => l.href),
  inLanguage: 'en',
  author: org,
  publisher: org,
});

export const researchList = (origin: string) => ({
  '@type': 'ItemList',
  name: 'TechNektar research',
  numberOfItems: works.length,
  itemListElement: works.map((w, i) => ({ '@type': 'ListItem', position: i + 1, name: w.name, url: `${origin}/research/${w.slug}/` })),
});

export const bookNode = (origin: string) => ({
  '@type': 'Book',
  name: writing.book.title,
  description: writing.book.body,
  image: `${origin}/covers/proven-word.jpg`,
  publisher: org,
  offers: writing.book.stores.map((s) => ({ '@type': 'Offer', url: s.href, availability: 'https://schema.org/InStock' })),
});

export const talkNodes = () =>
  talks.map((t) => ({
    '@type': 'VideoObject',
    name: `${t.title}, ${t.venue}`,
    description: t.note,
    embedUrl: `https://www.youtube.com/embed/${t.id}`,
    url: `https://www.youtube.com/watch?v=${t.id}`,
    thumbnailUrl: `https://i.ytimg.com/vi/${t.id}/hqdefault.jpg`,
    uploadDate: t.uploadDate,
    publisher: org,
  }));
