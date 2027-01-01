export const site = {
  name: 'TechNektar',
  tagline: 'Cross-Pollinating Innovation',
  title: 'TechNektar® | AI and deep-tech research consultancy',
  description:
    'TechNektar® is an independent research and engineering consultancy in AI safety, interpretability, fine-tuning, turbomachinery and control. Based in London and Bengaluru, working worldwide.',
  email: 'info@technektar.com',
  nav: [
    { label: 'Products', href: '/products/' },
    { label: 'Consulting', href: '/consulting/' },
    { label: 'Research', href: '/research/' },
    { label: 'Open source', href: '/open-source/' },
    { label: 'Publishing', href: '/publishing/' },
    { label: 'About', href: '/about/' },
  ],
  cta: { label: 'Book a conversation', href: '/contact/' },
  hero: {
    heading: 'Where frontier research becomes product',
    sub: 'TechNektar® carries ideas between fields that rarely meet. We consult in AI and deep-tech engineering, publish our research, and build products of our own.',
  },
  expertise: ['Artificial intelligence', 'Mechanistic interpretability', 'Fine-tuning', 'Foundation models', 'AI safety', 'Aerodynamics', 'Turbomachinery', 'Supercritical CO₂ power cycles', 'Digital twins', 'Reinforcement-learning control', 'Predictive maintenance', 'Causal inference', 'World models'],
  // Modelled as fields, not display strings: the footer lines and the
  // schema.org PostalAddress are both derived from these (see addressLines).
  addresses: [
    {
      label: 'London',
      street: '5 Brayford Square',
      locality: 'London',
      postalCode: 'E1 0SG',
      country: 'United Kingdom',
      countryCode: 'GB',
    },
    {
      label: 'Bengaluru',
      street: '2nd and 3rd Floor, No. 472/7, Balaji Arcade, AVS Compound, 20th L Cross Road, AVS Layout, Ejipura',
      area: 'Koramangala',
      locality: 'Bengaluru',
      postalCode: '560095',
      region: 'Karnataka',
      country: 'India',
      countryCode: 'IN',
    },
  ],
  social: [
    { label: 'GitHub', href: 'https://github.com/SharathSPhD' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/technektar' },
    { label: 'X', href: 'https://x.com/TechNektar' },
    { label: 'Scholar', href: 'https://scholar.google.com/citations?user=dcyu5ucAAAAJ&hl=en' },
    { label: 'Substack', href: 'https://technektar.substack.com/' },
    { label: 'YouTube', href: 'https://www.youtube.com/playlist?list=PLDVuUgaLkOL1O58tGrO9MZ0RCqO3fxq43' },
  ],
  footer: {
    // Status is deliberately precise: the UK mark registered on 9 October 2026
    // (UKIPO certificate, effective 22 July 2026). Only legally necessary
    // identifiers are shown; the GSTIN is the Indian entity's public registration.
    entity:
      'TechNektar® is a UK registered trade mark No. UK00004419288 (classes 9, 16, 42). An independent research & engineering consultancy based in Bengaluru, India · GSTIN 29BBRPS0350L1Z1.',
    copyright: '© 2026 TechNektar® · Cross-Pollinating Innovation',
  },
} as const;

export type Address = (typeof site.addresses)[number];

/** The postal block as displayed, derived from the structured address. */
export function addressLines(addr: Address): string[] {
  const region = 'region' in addr ? addr.region : undefined;
  const area = 'area' in addr ? addr.area : undefined;
  return [
    site.name,
    addr.street,
    `${area ? `${area}, ` : ''}${addr.locality} ${addr.postalCode}`,
    region ? `${region}, ${addr.country}` : addr.country,
  ];
}
