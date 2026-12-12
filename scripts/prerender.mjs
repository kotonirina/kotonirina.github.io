import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { render } from '../.ssr/entry-server.js';

const LANGS = ['en', 'fr'];
const OG_LOCALE = { en: 'en_US', fr: 'fr_FR' };
const OG_IMAGE = { path: '/og.png', width: 1200, height: 630 };

const escapeHtml = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const pagePath = (lang) => (lang === 'en' ? '/' : `/${lang}/`);

/** Replace a placeholder and fail loudly if it is missing (a silent no-op would ship a broken page). */
function replaceOnce(source, search, replacement) {
  const found = search instanceof RegExp ? search.test(source) : source.includes(search);
  if (!found) {
    throw new Error(`Template placeholder not found: ${search}`);
  }
  return source.replace(search, () => replacement);
}

function seoTags(data, lang) {
  const canonical = data.site + pagePath(lang);
  const image = data.site + OG_IMAGE.path;
  const title = escapeHtml(data.title);
  const description = escapeHtml(data.description);
  const structured = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Person',
      name: data.name,
      jobTitle: data.role,
      url: canonical,
      sameAs: [data.github, data.linkedin],
    },
  }).replaceAll('<', '\\u003c');
  return [
    `<meta name="description" content="${description}">`,
    `<link rel="canonical" href="${canonical}">`,
    ...LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${data.site}${pagePath(l)}">`),
    `<link rel="alternate" hreflang="x-default" href="${data.site}/">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${escapeHtml(data.name)}">`,
    `<meta property="og:locale" content="${OG_LOCALE[lang]}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${canonical}">`,
    `<meta property="og:image" content="${image}">`,
    `<meta property="og:image:width" content="${OG_IMAGE.width}">`,
    `<meta property="og:image:height" content="${OG_IMAGE.height}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${title}">`,
    `<meta name="twitter:description" content="${description}">`,
    `<meta name="twitter:image" content="${image}">`,
    `<script type="application/ld+json">${structured}</script>`,
  ].join('');
}

const template = await readFile('dist/index.html', 'utf8');
let site = '';

for (const lang of LANGS) {
  const data = render(lang);
  site = data.site;
  let page = template;
  page = replaceOnce(page, 'lang="en"', `lang="${lang}"`);
  page = replaceOnce(page, /<title>.*?<\/title>/, `<title>${escapeHtml(data.title)}</title>`);
  page = replaceOnce(page, '<!--seo-->', seoTags(data, lang));
  page = replaceOnce(page, '<div id="root"></div>', `<div id="root">${data.html}</div>`);
  const target = lang === 'en' ? 'dist' : `dist/${lang}`;
  await mkdir(target, { recursive: true });
  await writeFile(`${target}/index.html`, page);
}

const urls = LANGS.map((lang) => {
  const alternates = LANGS.map(
    (l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${site}${pagePath(l)}"/>`,
  ).join('');
  return `<url><loc>${site}${pagePath(lang)}</loc>${alternates}</url>`;
}).join('');
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>\n`,
);
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
await writeFile('dist/.nojekyll', '');
await rm('.ssr', { recursive: true, force: true });
console.log('Prerendered', LANGS.join(', '), 'and generated sitemap.xml and robots.txt for', site);
