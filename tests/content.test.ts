import { describe, expect, it } from 'vitest';
import { addressLines, site } from '../src/data/site';
import { caseStudies, deeptechPublications, deeptechExperience } from '../src/data/research';
import { about } from '../src/data/about';
import { products } from '../src/data/products';
import { repos } from '../src/data/repos';
import { faqs, services, servicesIntro } from '../src/data/services';
import { papers, themes, works } from '../src/data/work';
import { researchDives, serviceDives } from '../src/data/deep-dives';
import { writing } from '../src/data/writing';
import { areas, chapters } from '../src/data/flight';
import { appEmbeds, reads, stats, talks, videos } from '../src/data/media';

/** Every word we wrote for the pages, for the checks on wording. */
const copy = JSON.stringify([caseStudies, deeptechExperience, about, products, repos, faqs, services, servicesIntro, works, themes, site.hero, researchDives, serviceDives]);

const externalLinks: string[] = [
  ...site.social.map((s) => s.href),
  ...[...works, ...caseStudies].flatMap((p) => p.links.map((l) => l.href)),
  ...papers.map((p) => p.href),
  deeptechPublications.scholar.href,
  ...writing.outlets.map((o) => o.href),
  ...writing.podcast.platforms.map((p) => p.href),
  ...writing.book.stores.map((s) => s.href),
  ...appEmbeds.flatMap((a) => [a.embedUrl, a.openUrl]),
  ...reads.flatMap((r) => [r.href, ...r.items.map((i) => i.href)]),
];

describe('site config', () => {
  it('nav entries are pages', () => {
    for (const item of site.nav) expect(item.href).toMatch(/^\/[a-z-]+\/$/);
  });
  it('has a valid contact email', () => {
    expect(site.email).toMatch(/^[^@\s]+@[^@\s]+\.[a-z]+$/);
  });
  it('addresses render correctly and contain no banned location text', () => {
    const rendered = site.addresses.map((a) => addressLines(a).join('\n'));
    expect(rendered.join(' ')).not.toMatch(/prestige|primrose/i);
    expect(rendered[0]).toBe('TechNektar\n5 Brayford Square\nLondon E1 0SG\nUnited Kingdom');
    expect(rendered[1]).toBe(
      'TechNektar\n2nd and 3rd Floor, No. 472/7, Balaji Arcade, AVS Compound, 20th L Cross Road, AVS Layout, Ejipura\nKoramangala, Bengaluru 560095\nKarnataka, India'
    );
  });
  it('footer states the registered trade mark and GSTIN, with no disavowal', () => {
    expect(site.footer.entity).toContain('UK00004419288');
    expect(site.footer.entity).toContain('registered trade mark');
    expect(site.footer.entity).toContain('29BBRPS0350L1Z1');
    expect(site.footer.entity).not.toMatch(/not affiliated/i);
  });
  it('uses the registered mark symbol and never the TM symbol', () => {
    const all = JSON.stringify(site) + copy;
    expect(all).not.toContain('™');
    expect(site.footer.copyright).toContain('®');
  });
  it('publishes no private registration data', () => {
    const all = JSON.stringify(site);
    expect(all.replace('29BBRPS0350L1Z1', '')).not.toMatch(/BBRPS0350L/i); // PAN (only inside the GSTIN)
    expect(all).not.toMatch(/10791610000671/); // bank account
    expect(all).not.toMatch(/HDFC0001079/); // IFSC
    expect(all).not.toMatch(/9986526623/); // personal mobile
    expect(all).not.toMatch(/sharath\.sathish@/i); // personal email
    expect(all).not.toMatch(/UDYAM-KR-03-0729811/); // registration id withheld by choice
  });
  it('addresses carry no correspondence/registered qualifiers', () => {
    for (const addr of site.addresses) {
      expect(addr.label).not.toMatch(/correspondence|registered/i);
    }
    expect(site.addresses.map((a) => a.label)).toEqual(['London', 'Bengaluru']);
  });
});

describe('butterfly chapters', () => {
  const links = chapters.flatMap((c) => [
    ...(c.cta ? [c.cta.href] : []),
    ...c.items.flatMap((i) => i.links.map((l) => l.href)),
  ]);
  it('have unique ids and valid links', () => {
    expect(new Set(chapters.map((c) => c.id)).size).toBe(chapters.length);
    for (const href of links) expect(href).toMatch(/^(https:\/\/|\/[a-z-]+\/)/);
  });
  it('name no client and link no client repository', () => {
    expect(JSON.stringify(chapters) + copy).not.toMatch(/axis ?meru|eastnets|nyaya-verify|prabhasa-samskrutam/i);
  });
});

describe('research projects', () => {
  it('fill every theme and link to projects that exist', () => {
    const slugs = works.map((w) => w.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const t of themes) expect(works.some((w) => w.theme === t.id), t.id).toBe(true);
    for (const w of works) for (const r of w.related) expect(slugs, w.slug).toContain(r);
    for (const x of [...papers, ...repos]) if (x.page) expect(slugs, x.page).toContain(x.page);
  });
  it('counts match the 2026 roundup', () => {
    expect(papers).toHaveLength(12);
    expect(repos).toHaveLength(32);
  });
  it('long reads belong to real pages and carry questions', () => {
    for (const s of Object.keys(researchDives)) expect(works.map((w) => w.slug)).toContain(s);
    for (const s of Object.keys(serviceDives)) expect(services.map((x) => x.slug)).toContain(s);
    for (const d of [...Object.values(researchDives), ...Object.values(serviceDives)]) {
      for (const f of d.faqs) expect(f.q.endsWith('?'), f.q).toBe(true);
      for (const r of d.table?.rows ?? []) expect(r).toHaveLength(d.table!.head.length);
    }
  });
  it('search descriptions fit in a result', () => {
    for (const x of [...works, ...products, ...services]) {
      expect(x.description.length, x.slug).toBeGreaterThan(70);
      expect(x.description.length, x.slug).toBeLessThanOrEqual(170);
    }
  });
  it('contains no placeholder or lorem text', () => {
    expect(copy).not.toMatch(/lorem|TODO|placeholder|xxx/i);
  });
  it('unabbreviated institution names are used', () => {
    const text = [
      JSON.stringify(deeptechExperience),
      JSON.stringify(about),
    ].join(' ');
    expect(text).toContain('Vikram Sarabhai Space Centre');
    expect(text).toContain('Indian Space Research Organisation');
    expect(text).toContain('General Electric');
    expect(text).toContain('Indian Institute of Science');
    expect(text).toContain("City St George's, University of London");
    expect(text).toContain('University of York');
    // no bare abbreviations
    expect(text).not.toMatch(/\bISRO\b|\bGE\b|\bIISc\b|\bEPSRC\b/);
  });
  it('postdoc is at City, University of London', () => {
    const postdoc = deeptechExperience.find((e) => e.title.includes('Postdoc'))!;
    expect(postdoc.body).toContain('City, University of London');
    expect(postdoc.body).not.toContain('York');
  });
  it('banned phrasings are gone', () => {
    const text = copy;
    expect(text).not.toMatch(/gated to evidence|evidence-gated|honest/i);
    expect(text).not.toMatch(/information-entropy pricing/i);
  });
  it('deep-tech includes the four technektar.dev highlights with figures', () => {
    for (const slug of ['aero-turbine', 'predictive-maintenance', 'gyroscope', 'remote-monitoring']) {
      const p = caseStudies.find((x) => x.slug === slug)!;
      expect(p, slug).toBeDefined();
      expect(p.figure, slug).toMatch(/^figures\//);
      expect(JSON.stringify(p.links)).toContain('technektar.dev');
    }
  });
  it('prabhasa-babylm shows the leaderboard rank', () => {
    const p = works.find((x) => x.slug === 'prabhasa-babylm')!;
    expect(p.description).toContain('3rd');
    expect(p.figure!.src).toContain('babylm-leaderboard');
  });
  it('founder name never appears in site copy', () => {
    // GitHub and Colab addresses carry the account name; the wording must not.
    expect(copy.replace(/https:[^"]+/g, '')).not.toMatch(/Sharath|Sathish/);
  });
});

describe('external links', () => {
  it('are all https', () => {
    for (const href of externalLinks) {
      if (href.startsWith('#')) continue;
      if (href.startsWith('mailto:')) continue;
      expect(href, href).toMatch(/^https:\/\//);
    }
  });
  it('include the key destinations', () => {
    const joined = externalLinks.join(' ');
    expect(joined).toContain('github.com/SharathSPhD');
    expect(joined).toContain('huggingface.co/spaces/qbz506/dreamprice-demo');
    expect(joined).toContain('technektar.substack.com');
    expect(joined).toContain('linkedin.com/company/technektar');
    expect(joined).toContain('amzn.in');
    expect(joined).toContain('books.apple.com');
    expect(joined).toContain('scholar.google.com');
  });
});

describe('book', () => {
  it('is The Proven Word with ebook and print store links', () => {
    expect(writing.book.title).toBe('The Proven Word');
    expect(writing.book.stores).toHaveLength(6);
    const joined = writing.book.stores.map((s) => s.href).join(' ');
    for (const h of ['amazon.in/dp/B0HN5G4JH7', 'flipkart.com', 'store.pothi.com']) expect(joined).toContain(h);
  });
});

describe('media hub', () => {
  it('has a full video list with valid ids', () => {
    expect(videos.length).toBeGreaterThanOrEqual(12);
    for (const v of videos) {
      expect(v.id).toMatch(/^[\w-]{11}$/);
      expect(v.title.length).toBeGreaterThan(5);
    }
  });
  it('has embeddable apps including the flagship set', () => {
    const ids = appEmbeds.map((a) => a.id);
    for (const expected of ['prabodha', 'dreamprice', 'triz', 'coffee', 'kundali']) {
      expect(ids).toContain(expected);
    }
  });
  it('reading hub covers Medium, Substack and the blog with real posts', () => {
    expect(reads).toHaveLength(3);
    for (const outlet of reads) expect(outlet.items.length).toBeGreaterThanOrEqual(4);
    const joined = JSON.stringify(reads);
    expect(joined).toContain('Coffee Shop Mystery');
  });
});

describe('public talks', () => {
  it('lists invited talks with a venue and a valid video id', () => {
    expect(talks.length).toBeGreaterThanOrEqual(1);
    for (const t of talks) {
      expect(t.id).toMatch(/^[\w-]{11}$/);
      expect(t.venue.length).toBeGreaterThan(5);
      expect(t.note.length).toBeGreaterThan(20);
    }
  });
  it('includes the Active Inference Institute ModelStream talk', () => {
    const actinf = talks.find((t) => t.venue.includes('Active Inference Institute'));
    expect(actinf).toBeDefined();
    expect(actinf!.id).toBe('U9Z0TIeq1Fc');
  });
});

describe('positioning', () => {
  it('fintech leads on delivered value', () => {
    expect(services.find((x) => x.slug === 'fintech')!.title).toBe('Decisions that deliver value');
  });
  it('neo-fm is described without a nationality frame, price or safety boast', () => {
    const neo = JSON.stringify(products.find((p) => p.slug === 'neo-fm'));
    expect(neo).not.toMatch(/India-first|resistant|£|\$|₹/);
  });
  it('never mentions the gated prabhasa-samskrutam repo, nor the client repository', () => {
    expect(copy + externalLinks.join(' ')).not.toMatch(/prabhasa-samskrutam|SharathSPhD\/pravrudhi/);
  });
  it('homepage hexagons cover the main areas', () => {
    for (const n of site.nav.filter((x) => x.label !== 'About')) expect(areas.map((a) => a.href)).toContain(n.href);
  });
});
