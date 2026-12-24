import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { sharePages, withShare } from '../scripts/share-pages';
import { sitemapPaths } from '../scripts/sitemap-paths';

const template = readFileSync('index.html', 'utf8');
const origin = 'https://example.com';
describe('Link previews', () => {
  it('covers every address in the sitemap', () => {
    expect(sharePages.map((page) => page.path).sort()).toEqual(
      [...sitemapPaths].sort(),
    );
  });
  it('uses light JPEG images that exist', () => {
    for (const { image } of sharePages) {
      expect(image, image).toMatch(/^\/share\/.+\.jpg$/);
      expect(existsSync(`public${image}`), image).toBe(true);
      expect(statSync(`public${image}`).size, image).toBeLessThan(300_000);
    }
  });
  it('writes the preview of a project without running any script', () => {
    const page = sharePages.find(({ path }) =>
      path.endsWith('/smartinventory'),
    );
    const html = withShare(template, page!, origin);
    const head = new DOMParser().parseFromString(html, 'text/html').head;
    const meta = (name: string) =>
      head
        .querySelector(`meta[property="${name}"], meta[name="${name}"]`)
        ?.getAttribute('content');
    expect(head.querySelector('title')?.textContent).toContain(
      'SmartInventory',
    );
    expect(meta('og:url')).toBe(`${origin}/proyectos/smartinventory`);
    expect(meta('og:image')).toBe(`${origin}/share/smartinventory.jpg`);
    expect(meta('twitter:card')).toBe('summary_large_image');
    expect(meta('description')).toBeTruthy();
  });
  it('escapes the text it writes', () => {
    const html = withShare(
      template,
      {
        path: '/',
        title: 'A "b" <c>',
        description: '&',
        image: '/share/x.jpg',
      },
      origin,
    );
    expect(html).toContain('A &quot;b&quot; &lt;c&gt;');
    expect(html).not.toContain('<c>');
  });
});
