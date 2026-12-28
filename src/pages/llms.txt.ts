import type { APIRoute } from 'astro';
import { about } from '../data/about';
import { products } from '../data/products';
import { repos } from '../data/repos';
import { faqs, services } from '../data/services';
import { site } from '../data/site';
import { papers, works } from '../data/work';
import { writing } from '../data/writing';

export const prerender = true;

/** /llms.txt: a plain summary for AI assistants, built from the same data as the pages (see llmstxt.org). */
export const GET: APIRoute = ({ site: origin }) => {
  const url = (p: string) => new URL(import.meta.env.BASE_URL.replace(/\/$/, '') + p, origin).href;
  const text = [
    `# ${site.name}`,
    `> ${site.description}`,
    `Contact: ${site.email}`,
    '## Consulting',
    ...services.map((s) => `- [${s.name}](${url(`/consulting/${s.slug}/`)}): ${s.description}`),
    '## Products',
    ...products.map((p) => `- [${p.name}](${url(`/products/${p.slug}/`)}): ${p.description}`),
    '## Research',
    ...works.map((w) => `- [${w.name}](${url(`/research/${w.slug}/`)}): ${w.description}`),
    '## Papers and preprints, 2026',
    ...papers.map((p) => `- [${p.title}](${p.href}): ${p.venue}`),
    '## Book',
    `- [${writing.book.title}](${url('/publishing/the-proven-word/')}): ${writing.book.body}`,
    '## Open source',
    ...repos.map((r) => `- [${r.name}](https://github.com/SharathSPhD/${r.repo}): ${r.text}`),
    '## Questions',
    ...faqs.map((f) => `- ${f.q} ${f.a}`),
    '## About',
    ...about.paragraphs,
    site.footer.entity,
  ].join('\n');
  return new Response(text.replace(/\n(## )/g, '\n\n$1') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
