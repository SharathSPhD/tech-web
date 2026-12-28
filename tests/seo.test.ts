import { describe, expect, it } from 'vitest';
import { bookNode, breadcrumbs, faqPage, homeGraph, researchList, serviceNode, talkNodes } from '../src/data/seo';
import { faqs, services } from '../src/data/services';

const ORIGIN = 'https://www.technektar.com';
const graph = [
  ...homeGraph(ORIGIN),
  faqPage(faqs),
  researchList(ORIGIN),
  bookNode(ORIGIN),
  ...talkNodes(),
  ...services.map((s) => serviceNode(s, `consulting/${s.slug}/`)),
] as Array<Record<string, any>>;
const byType = (t: string) =>
  graph.find((n) => (Array.isArray(n['@type']) ? n['@type'].includes(t) : n['@type'] === t))!;

describe('structured data', () => {
  it('gives every node a type and survives JSON', () => {
    expect(() => JSON.parse(JSON.stringify(graph))).not.toThrow();
    for (const node of graph) expect(node['@type']).toBeDefined();
  });

  it('breadcrumbs start at home and are numbered', () => {
    const items = breadcrumbs(ORIGIN, [['Research', 'research/'], ['CINS', 'research/cins/']]).itemListElement;
    expect(items.map((i) => i.position)).toEqual([1, 2, 3]);
    expect(items[2]!.item).toBe(`${ORIGIN}/research/cins/`);
  });

  it('describes the organization with both offices', () => {
    const org = byType('Organization');
    expect(org.name).toBe('TechNektar');
    expect(org.email).toBe('info@technektar.com');
    expect(org.address).toHaveLength(2);
    const [london, bengaluru] = org.address;
    expect(london).toMatchObject({
      addressLocality: 'London',
      postalCode: 'E1 0SG',
      addressCountry: 'GB',
    });
    expect(bengaluru).toMatchObject({
      addressLocality: 'Bengaluru',
      addressRegion: 'Karnataka',
      postalCode: '560095',
      addressCountry: 'IN',
    });
    expect(org.sameAs.length).toBeGreaterThanOrEqual(5);
    expect(org.knowsAbout).toContain('Turbomachinery');
  });

  it('lists the research catalogue', () => {
    const list = byType('ItemList');
    expect(list.numberOfItems).toBe(12);
    expect(list.itemListElement[0].url).toBe(`${ORIGIN}/research/active-circuit-discovery/`);
  });

  it('exposes talks as VideoObjects', () => {
    const video = byType('VideoObject');
    expect(video.embedUrl).toContain('U9Z0TIeq1Fc');
    expect(video.name).toContain('Active Inference Institute');
  });

  it('answers common questions for answer engines', () => {
    const faq = byType('FAQPage');
    expect(faq.mainEntity.length).toBeGreaterThanOrEqual(5);
    for (const q of faq.mainEntity) {
      expect(q.name.endsWith('?')).toBe(true);
      expect(q.acceptedAnswer.text.length).toBeGreaterThan(20);
    }
  });

  it('never leaks private registration data into structured output', () => {
    const raw = JSON.stringify(graph);
    expect(raw).not.toMatch(/BBRPS0350L|10791610000671|HDFC0001079|9986526623/);
  });
});
