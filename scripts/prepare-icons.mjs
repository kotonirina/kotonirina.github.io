import { mkdir, readFile, readdir, copyFile, writeFile, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const catalog = JSON.parse(await readFile(join(root, 'src/content/toolkit.json'), 'utf8'));
const brands = [
  ...new Set(
    catalog.groups
      .flatMap((group) => group.skills)
      .filter((skill) => skill.core)
      .map((skill) => skill.brand)
      .filter(Boolean),
  ),
].sort();
const source = join(root, 'node_modules/devicon/icons');
const output = join(root, 'public/tech-icons');
const manifest = {};
const missing = [];
// Fail if the dependency was not installed. Missing individual logos use semantic fallbacks.
await readdir(source);
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const brand of brands) {
  if (!/^[a-z0-9]+$/.test(brand)) throw new Error(`Invalid brand id: ${brand}`);
  const folder = join(source, brand);
  const files = await readdir(folder).catch((error) => {
    if (error.code === 'ENOENT') return [];
    throw error;
  });
  const variants = ['original', 'plain', 'line', 'original-wordmark', 'plain-wordmark'];
  const file =
    variants.map((variant) => `${brand}-${variant}.svg`).find((name) => files.includes(name)) ??
    files.filter((name) => name.endsWith('.svg')).sort()[0];
  if (!file) {
    missing.push(brand);
    continue;
  }
  await copyFile(join(folder, file), join(output, `${brand}.svg`));
  manifest[brand] = `/tech-icons/${brand}.svg`;
}
// Preserve attribution when redistributing the SVG assets.
const packageRoot = join(root, 'node_modules/devicon');
const license = (await readdir(packageRoot)).find((name) => /^license(?:\.|$)/i.test(name));
if (license) await copyFile(join(packageRoot, license), join(output, 'DEVICON-LICENSE.txt'));
await writeFile(
  join(output, 'NOTICE.txt'),
  'Technology logos from Devicon (https://github.com/devicons/devicon). Brand marks remain the property of their respective owners.\n',
);
await writeFile(join(root, 'src/content/brand-assets.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log(`Prepared ${Object.keys(manifest).length} technology logos.`);
if (missing.length) console.warn(`Semantic icon fallback: ${missing.join(', ')}`);
