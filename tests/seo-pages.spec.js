// @ts-check
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const SITE = 'https://www.queryjson.com';
const PAGES = ['/', '/json-to-csv/', '/xml-to-json/', '/csv-to-json/', '/json-to-markdown-table/', '/query-json-with-sql/'];

test.describe('SEO pages', () => {
  for (const pagePath of PAGES) {
    test(`${pagePath} has one H1, a www canonical, valid structured data and working links`, async ({ page, request }) => {
      await page.goto(pagePath);

      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', SITE + pagePath);

      const title = await page.title();
      expect(title.length).toBeGreaterThan(20);
      expect(title.length).toBeLessThanOrEqual(65);
      const description = await page.locator('meta[name="description"]').getAttribute('content');
      expect(description && description.length).toBeLessThanOrEqual(160);

      // Every JSON-LD block parses
      for (const block of await page.locator('script[type="application/ld+json"]').allTextContents()) {
        expect(() => JSON.parse(block)).not.toThrow();
      }

      // Every internal link resolves
      const hrefs = await page.locator('a[href^="/"]').evaluateAll(as => [...new Set(as.map(a => a.getAttribute('href')))]);
      for (const href of hrefs) {
        const res = await request.get(href.split('#')[0]);
        expect(res.status(), `${href} on ${pagePath}`).toBe(200);
      }
    });
  }

  test('sitemap lists every page on the www domain', () => {
    const sitemap = fs.readFileSync(path.join(__dirname, '..', 'sitemap.xml'), 'utf8');
    for (const pagePath of [...PAGES, '/app/']) {
      expect(sitemap).toContain(`<loc>${SITE}${pagePath}</loc>`);
    }
    expect(sitemap).not.toContain('https://queryjson.com');
  });

  test('installed app opens /app/ and keeps the original app id', async ({ page, request }) => {
    for (const pagePath of ['/', '/app/']) {
      await page.goto(pagePath);
      const href = await page.locator('link[rel="manifest"]').getAttribute('href');
      const manifest = await (await request.get(href)).json();
      expect(manifest.start_url).toBe('/app/');
      expect(manifest.id).toBe('/');
      expect(manifest.scope).toBe('/');
    }
  });

  test('home page links to every tool page', async ({ page }) => {
    await page.goto('/');
    for (const pagePath of PAGES.slice(1)) {
      await expect(page.locator(`.conversions a[href="${pagePath}"]`)).toHaveCount(1);
    }
  });
});
