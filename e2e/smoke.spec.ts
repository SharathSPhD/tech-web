import { expect, test } from '@playwright/test';

test('homepage leads to a conversation', async ({ page }) => {
  await page.goto('./');
  await expect(page).toHaveTitle(/TechNektar/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Where frontier research becomes product');
  await page.locator('main').getByRole('link', { name: 'Book a conversation' }).first().click();
  await expect(page).toHaveURL(/\/contact\/$/);
});

test('homepage hexagon flies to its page, and Back restores the butterfly', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('[data-flight][data-ready]')).toBeVisible();
  await page.locator('.spots').getByRole('link', { name: 'Research' }).click();
  await expect(page).toHaveURL(/\/research\/$/);
  await page.goBack();
  await expect(page.locator('[data-flight][data-ready]')).toBeVisible();
  await expect(page.locator('[data-cell]')).toBeHidden();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('links to the old one-page sections still land somewhere useful', async ({ page }) => {
  await page.goto('./#services');
  await expect(page).toHaveURL(/\/consulting\/$/);
});

test('butterfly: a chapter opens, and going back restores the hero', async ({ page }) => {
  await page.goto('./2026/');
  const hero = page.locator('[data-flight][data-ready]');
  await expect(hero).toBeVisible();
  await page.getByRole('button', { name: 'neo-fm', exact: true }).click();
  await expect(page).toHaveURL(/#neo-fm$/);
  await expect(page.getByRole('heading', { name: 'Make a wish. It becomes a song.' })).toBeVisible();
  await page.goBack();
  await expect(page.locator('[data-cell]')).toBeHidden();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('2026 page has its own title, film and link previews', async ({ page }) => {
  await page.goto('./2026/#reasoning');
  await expect(page.getByRole('heading', { name: 'Old logic, new models' })).toBeVisible();
  await expect(page).toHaveTitle(/took flight/);
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', /\/2026\/$/);
  await expect(page.locator('video')).toHaveAttribute('src', /film\.mp4$/);
});

test('every page is reachable, unique and described', async ({ page, request }) => {
  await page.goto('./');
  const root = new URL(page.url());
  const queue = [root.href];
  const seen = new Set(queue);
  const titles = new Map<string, string>();
  const descriptions = new Map<string, string>();
  while (queue.length) {
    const url = queue.shift()!;
    const res = await request.get(url);
    expect(res.status(), url).toBe(200);
    if (!res.headers()['content-type']?.includes('html')) continue;
    const page = await res.text();
    const title = page.match(/<title>(.*?)<\/title>/s)![1]!;
    const description = page.match(/<meta name="description" content="(.*?)"/s)![1]!;
    expect(titles.get(title), `${url} repeats a title`).toBeUndefined();
    expect(descriptions.get(description), `${url} repeats a description`).toBeUndefined();
    titles.set(title, url);
    descriptions.set(description, url);
    expect(page.match(/<h1[\s>]/g), url).toHaveLength(1);
    JSON.parse(page.match(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)![1]!);
    for (const [, href] of page.matchAll(/<a\s[^>]*?href="([^"]+)"/g)) {
      const next = new URL(href!, url);
      next.hash = '';
      if (next.origin !== root.origin || seen.has(next.href)) continue;
      expect(next.pathname, `${url} links outside the site base`).toContain(root.pathname);
      seen.add(next.href);
      queue.push(next.href);
    }
  }
  expect(seen.size).toBe(28);
});

test('open-source search narrows the list, with or without accents', async ({ page }) => {
  await page.goto('./open-source/');
  await page.getByLabel('Search projects').fill('pranava');
  await expect(page.getByRole('status')).toHaveText('1 of 32 projects');
  await expect(page.getByRole('link', { name: 'Praṇava' })).toBeVisible();
  await page.getByLabel('Search projects').fill('zzzz');
  await expect(page.getByRole('status')).toContainText('No projects match');
});

test('videos load from YouTube only after a click', async ({ page }) => {
  await page.goto('./publishing/');
  await expect(page.locator('iframe')).toHaveCount(0);
  await page.locator('#talks').getByRole('button', { name: /^Play/ }).click();
  await expect(page.locator('#talks iframe')).toHaveAttribute('src', /U9Z0TIeq1Fc\?autoplay=1/);
});

test('phone menu opens', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('./');
  await page.getByRole('button', { name: 'Menu' }).click();
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Consulting' }).click();
  await expect(page).toHaveURL(/\/consulting\/$/);
});

test('contact form shows success state on submit (network stubbed)', async ({ page }) => {
  await page.route('**/api/contact', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' })
  );
  await page.goto('./contact/');
  await page.fill('#cf-name', 'Test Person');
  await page.fill('#cf-email', 'test@example.com');
  await page.fill('#cf-msg', 'Hello from the smoke test.');
  await page.click('button[type=submit]');
  await expect(page.locator('#form-sent')).toBeVisible();
  await expect(page.locator('#contact-form')).toBeHidden();
});

test('no horizontal overflow at mobile width', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('./');
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  expect(overflow).toBeLessThanOrEqual(1);
});
