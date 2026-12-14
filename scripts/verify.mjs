import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const PAGES = [
  { lang: 'en', path: 'dist/index.html' },
  { lang: 'fr', path: 'dist/fr/index.html' },
];
const MUST_CONTAIN = [
  'Python',
  'Node.js',
  'BNP Paribas',
  'Carpe Vinum',
  'Mauritius Commercial Bank',
  'Digital Governance Unit',
  'TOGAF',
  'BPMN',
  'contact@kotonirina.dev',
];

const sitemap = await readFile('dist/sitemap.xml', 'utf8');
const robots = await readFile('dist/robots.txt', 'utf8');
assert.ok(sitemap.includes('<loc>') && sitemap.includes('hreflang="fr"'), 'sitemap.xml incomplete');
assert.ok(robots.includes('Sitemap: '), 'robots.txt has no Sitemap line');
await readFile('dist/og.png');

for (const { lang, path } of PAGES) {
  const html = await readFile(path, 'utf8');
  const fail = (message) => `${path}: ${message}`;

  assert.ok(html.includes(`<html lang="${lang}"`), fail('wrong html lang'));
  for (const word of MUST_CONTAIN) assert.ok(html.includes(word), fail(`missing ${word}`));
  for (const tag of ['rel="canonical"', 'hreflang="x-default"', 'og:image"', 'twitter:card'])
    assert.ok(html.includes(tag), fail(`missing ${tag}`));
  assert.ok(!html.includes('<div id="root"></div>'), fail('page is not prerendered'));
  assert.ok(!html.includes('—'), fail('contains an em dash'));

  const json = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)?.[1];
  assert.ok(json, fail('missing JSON-LD'));
  JSON.parse(json);

  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
  for (const [, anchor] of html.matchAll(/href="#([^"]+)"/g))
    assert.ok(ids.has(anchor), fail(`broken anchor #${anchor}`));
}
console.log('Static HTML checks passed for EN and FR.');
