import '@angular/compiler';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

describe('SEO Configuration', () => {
  it('provides robots.txt allowing crawling and pointing to sitemap.xml', () => {
    const robots = readFileSync(resolve(process.cwd(), 'public/robots.txt'), 'utf-8');
    expect(robots).toContain('User-agent: *');
    expect(robots).toContain('Allow: /');
    expect(robots).toContain('Sitemap: https://minime.blindmonk.in/sitemap.xml');
  });

  it('includes canonical, meta description, Open Graph, Twitter Card, and JSON-LD in index.html', () => {
    const html = readFileSync(resolve(process.cwd(), 'src/index.html'), 'utf-8');
    expect(html).toContain('<link rel="canonical" href="https://minime.blindmonk.in/">');
    expect(html).toContain('<meta name="description"');
    expect(html).toContain('<meta name="robots" content="index, follow');
    expect(html).toContain('<meta property="og:title"');
    expect(html).toContain('<meta property="og:description"');
    expect(html).toContain('<meta property="og:url"');
    expect(html).toContain('<meta name="twitter:card"');
    expect(html).toContain('<script type="application/ld+json">');
    expect(html).toContain('"@type": "WebApplication"');
  });

  it('provides AI-readable discovery files', () => {
    const llms = readFileSync(resolve(process.cwd(), 'public/llms.txt'), 'utf-8');
    const llmsFull = readFileSync(resolve(process.cwd(), 'public/llms-full.txt'), 'utf-8');

    expect(llms).toContain('# Minimi Tools');
    expect(llms).toContain('https://minime.blindmonk.in/sitemap.xml');
    expect(llmsFull).toContain('# Minimi Tools - Complete Catalog');
    expect(llmsFull).toContain('https://minime.blindmonk.in/');
  });
});
