import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import handler from '../api/contact';

const pages = 'https://sharathsphd.github.io';
const call = (method: string, origin: string, body?: object) =>
  handler(new Request('https://www.technektar.com/api/contact', {
    method, headers: { Origin: origin, 'Content-Type': 'application/json' }, body: body && JSON.stringify(body),
  }));
const message = { name: 'A', email: 'a@example.com', message: 'Hello', company: '' };

describe('contact function', () => {
  const mail = vi.fn(async () => new Response('{}'));
  beforeEach(() => { process.env.RESEND_API_KEY = 'test'; vi.stubGlobal('fetch', mail); mail.mockClear(); });
  afterEach(() => { delete process.env.RESEND_API_KEY; vi.unstubAllGlobals(); });

  it('answers the browser check from GitHub Pages without sending', async () => {
    const res = await call('OPTIONS', pages);
    expect(res.status).toBe(204);
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe(pages);
    expect(res.headers.get('Access-Control-Allow-Headers')).toBe('Content-Type');
    expect(mail).not.toHaveBeenCalled();
  });
  it('sends a message from GitHub Pages and lets the page read the result', async () => {
    const res = await call('POST', pages, message);
    expect(res.status).toBe(200);
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe(pages);
    expect(mail).toHaveBeenCalledOnce();
  });
  it('lets the page read an error too', async () => {
    const res = await call('POST', pages, { ...message, email: 'nope' });
    expect(res.status).toBe(400);
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe(pages);
  });
  it('accepts the portfolio site', async () => {
    const res = await call('POST', 'https://www.technektar.dev', message);
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe('https://www.technektar.dev');
  });
  it('gives no access to other sites', async () => {
    const res = await call('OPTIONS', 'https://example.com');
    expect(res.headers.get('Access-Control-Allow-Origin')).toBeNull();
  });
});
