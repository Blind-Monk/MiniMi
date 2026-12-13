import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';

const rootDir = process.cwd();
const browserDist = existsSync(resolve(rootDir, 'dist/minimi-app/browser'))
  ? resolve(rootDir, 'dist/minimi-app/browser')
  : resolve(rootDir, 'dist/minimi-app');

const indexPath = join(browserDist, 'index.html');
if (!existsSync(indexPath)) {
  console.error(`Could not find built index.html at ${indexPath}`);
  process.exit(1);
}

const baseHtml = readFileSync(indexPath, 'utf-8');
const catalogSource = readFileSync(resolve(rootDir, 'src/app/core/models/catalog.model.ts'), 'utf-8');

// Extract tool id, name, and description from catalog.model.ts
const itemRegex = /\{\s*id:\s*'([^']+)',\s*name:\s*'((?:\\'|[^'])*)',\s*category:\s*'tools',\s*subcategory:\s*'((?:\\'|[^'])*)',\s*description:\s*'((?:\\'|[^'])*)'/g;

let count = 0;
let match;
while ((match = itemRegex.exec(catalogSource)) !== null) {
  const [, id, rawName, , rawDesc] = match;
  const name = rawName.replace(/\\'/g, "'");
  const desc = rawDesc.replace(/\\'/g, "'");
  const escapedTitle = `${name} — Minimi Tools`.replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  const escapedDesc = desc.replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));

  let pageHtml = baseHtml.replace(
    /<title>[^<]*<\/title>/,
    `<title>${escapedTitle}</title>\n  <meta name="description" content="${escapedDesc}">`
  );

  const toolDir = join(browserDist, 'tools', id);
  mkdirSync(toolDir, { recursive: true });
  writeFileSync(join(toolDir, 'index.html'), pageHtml, 'utf-8');
  count++;
}

console.log(`Generated ${count} static tool pages in ${join(browserDist, 'tools')}`);
