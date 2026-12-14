import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';

const SITE_URL = 'https://minime.blindmonk.in';
const rootDir = process.cwd();
const browserDist = existsSync(resolve(rootDir, 'dist/minimi-app/browser'))
  ? resolve(rootDir, 'dist/minimi-app/browser')
  : resolve(rootDir, 'dist/minimi-app');

const indexPath = join(browserDist, 'index.html');
if (!existsSync(indexPath)) {
  console.error(`Could not find built index.html at ${indexPath}`);
  process.exit(1);
}

const escapeHtml = (str) =>
  str.replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));

const baseHtml = readFileSync(indexPath, 'utf-8');
const catalogSource = readFileSync(resolve(rootDir, 'src/app/core/models/catalog.model.ts'), 'utf-8');

const itemRegex =
  /\{\s*id:\s*'([^']+)',\s*name:\s*'((?:\\'|[^'])*)',\s*category:\s*'tools',\s*subcategory:\s*'((?:\\'|[^'])*)',\s*description:\s*'((?:\\'|[^'])*)'[\s\S]*?tags:\s*\[([^\]]*)\]/g;

const tools = [];
let match;
while ((match = itemRegex.exec(catalogSource)) !== null) {
  const [, id, rawName, rawSub, rawDesc, rawTags] = match;
  const name = rawName.replace(/\\'/g, "'");
  const subcategory = rawSub.replace(/\\'/g, "'");
  const description = rawDesc.replace(/\\'/g, "'");
  const tags = Array.from(rawTags.matchAll(/'([^']+)'/g)).map((m) => m[1]);
  tools.push({ id, name, subcategory, description, tags });
}

// Generate per-tool static HTML pages with full SEO metadata & JSON-LD
for (const tool of tools) {
  const toolUrl = `${SITE_URL}/tools/${tool.id}`;
  const pageTitle = `${tool.name} — Free Online Tool | Minimi`;
  const keywords = [tool.name, tool.subcategory, ...tool.tags, 'free online tool', 'client-side', 'Minimi'].join(', ');

  const structuredData = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: tool.name,
        url: toolUrl,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All',
        description: tool.description,
        keywords,
        inLanguage: 'en',
        isAccessibleForFree: true,
        browserRequirements: 'Requires a modern web browser with JavaScript enabled',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': toolUrl
        },
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        publisher: { '@type': 'Organization', name: 'BlindMonk', url: 'https://blindmonk.in/' }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Minimi Tools', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: tool.name, item: toolUrl }
        ]
      }
    ]
  });

  let pageHtml = baseHtml
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(pageTitle)}</title>`)
    .replace(
      /<meta name="description" content="[^"]*">/,
      `<meta name="description" content="${escapeHtml(tool.description)}">`
    )
    .replace(
      /<meta name="keywords" content="[^"]*">/,
      `<meta name="keywords" content="${escapeHtml(keywords)}">`
    )
    .replace(
      /<link rel="canonical" href="[^"]*">/,
      `<link rel="canonical" href="${toolUrl}">`
    )
    .replace(
      /<meta property="og:title" content="[^"]*">/,
      `<meta property="og:title" content="${escapeHtml(pageTitle)}">`
    )
    .replace(
      /<meta property="og:description" content="[^"]*">/,
      `<meta property="og:description" content="${escapeHtml(tool.description)}">`
    )
    .replace(
      /<meta property="og:url" content="[^"]*">/,
      `<meta property="og:url" content="${toolUrl}">`
    )
    .replace(
      /<meta property="og:image:alt" content="[^"]*">/,
      `<meta property="og:image:alt" content="${escapeHtml(tool.name)} on Minimi">`
    )
    .replace(
      /<meta name="twitter:title" content="[^"]*">/,
      `<meta name="twitter:title" content="${escapeHtml(pageTitle)}">`
    )
    .replace(
      /<meta name="twitter:description" content="[^"]*">/,
      `<meta name="twitter:description" content="${escapeHtml(tool.description)}">`
    )
    .replace(
      /<meta name="twitter:image:alt" content="[^"]*">/,
      `<meta name="twitter:image:alt" content="${escapeHtml(tool.name)} on Minimi">`
    )
    .replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script type="application/ld+json">${structuredData}</script>`
    )
    .replace(
      /<app-root><\/app-root>/,
      `<app-root><noscript><main><article><h1>${escapeHtml(tool.name)}</h1><p>${escapeHtml(tool.subcategory)}</p><p>${escapeHtml(tool.description)}</p><p>Tags: ${escapeHtml(tool.tags.join(', '))}</p><p>Minimi runs this tool entirely in your browser. No file or text upload is required.</p><p><a href="${SITE_URL}/">Browse all Minimi Tools</a></p></article></main></noscript></app-root>`
    );

  const toolDir = join(browserDist, 'tools', tool.id);
  mkdirSync(toolDir, { recursive: true });
  writeFileSync(join(toolDir, 'index.html'), pageHtml, 'utf-8');
}

// Inject crawlable noscript tool directory into root index.html
const directoryLinks = tools
  .map((t) => `<li><a href="/tools/${t.id}">${escapeHtml(t.name)}</a> — ${escapeHtml(t.description)}</li>`)
  .join('');
const updatedRootHtml = baseHtml.replace(
  /<app-root><\/app-root>/,
  `<app-root><noscript><main><h1>Minimi — 100+ Free Online Tools</h1><ul>${directoryLinks}</ul></main></noscript></app-root>`
);
writeFileSync(indexPath, updatedRootHtml, 'utf-8');

const llmsSummary = `# Minimi Tools

> Minimi is a collection of 100+ free, browser-based developer, PDF, image, audio/video, security, design, and productivity tools. Files and text are processed locally in the browser whenever possible.

## Main pages

- [Minimi Tools homepage](${SITE_URL}/): Browse all tools and search by task.
- [Sitemap](${SITE_URL}/sitemap.xml): Complete machine-readable list of public pages.
- [Full AI-readable tool catalog](${SITE_URL}/llms-full.txt): Detailed descriptions and URLs for every tool.

## Tool pages

${tools.map((t) => `- [${t.name}](${SITE_URL}/tools/${t.id}): ${t.description}`).join('\n')}

## Usage

Use each tool page URL for the canonical description of a tool. Minimi tools run client-side and do not require an account.
`;

const llmsFull = `# Minimi Tools - Complete Catalog

> Machine-readable reference for all public Minimi tool pages.

${tools
  .map(
    (t) =>
      `## ${t.name}

URL: ${SITE_URL}/tools/${t.id}
Category: ${t.subcategory}
Description: ${t.description}
Keywords: ${t.tags.join(', ')}
`
  )
  .join('\n')}
`;

writeFileSync(join(browserDist, 'llms.txt'), llmsSummary, 'utf-8');
writeFileSync(join(browserDist, 'llms-full.txt'), llmsFull, 'utf-8');

// Generate sitemap.xml
const today = new Date().toISOString().split('T')[0];
const sitemapUrls = [
  `  <url>\n    <loc>${SITE_URL}/</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>`,
  ...tools.map(
    (t) =>
      `  <url>\n    <loc>${SITE_URL}/tools/${t.id}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>`
  )
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.join('\n')}
</urlset>
`;

writeFileSync(join(browserDist, 'sitemap.xml'), sitemapXml, 'utf-8');

console.log(`Generated ${tools.length} SEO tool pages, sitemap.xml, llms.txt, and llms-full.txt in ${browserDist}`);
