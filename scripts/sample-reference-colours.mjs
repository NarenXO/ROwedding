import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const toHex = (r, g, b) =>
  '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();

async function sampleMedian10x10(imagePath, xPct, yPct) {
  const img = sharp(imagePath);
  const meta = await img.metadata();
  const w = meta.width;
  const h = meta.height;

  const left = Math.max(0, Math.min(w - 10, Math.round(w * xPct) - 5));
  const top = Math.max(0, Math.min(h - 10, Math.round(h * yPct) - 5));

  const { data } = await img
    .extract({ left, top, width: 10, height: 10 })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const rs = [];
  const gs = [];
  const bs = [];
  for (let i = 0; i < data.length; i += 3) {
    rs.push(data[i]);
    gs.push(data[i + 1]);
    bs.push(data[i + 2]);
  }
  rs.sort((a, b) => a - b);
  gs.sort((a, b) => a - b);
  bs.sort((a, b) => a - b);
  const mid = Math.floor(rs.length / 2);
  return toHex(rs[mid], gs[mid], bs[mid]);
}

const siteTargets = [
  { file: 'site_01.png', element: 'Hero background (centre)', x: 0.5, y: 0.48 },
  { file: 'site_01.png', element: 'Hero heading / names', x: 0.44, y: 0.31 },
  { file: 'site_01.png', element: 'Hero quote / body', x: 0.5, y: 0.21 },
  { file: 'site_03.png', element: 'Open card ivory surface', x: 0.3, y: 0.49 },
  { file: 'site_03.png', element: 'Open card maroon script', x: 0.47, y: 0.5 },
  { file: 'site_05.png', element: 'Families cream background', x: 0.5, y: 0.28 },
  { file: 'site_05.png', element: 'Families heading / names', x: 0.46, y: 0.13 },
  { file: 'site_06.png', element: 'Wedding section background', x: 0.5, y: 0.2 },
  { file: 'site_06.png', element: 'Wedding frosted card', x: 0.35, y: 0.35 },
  { file: 'site_06.png', element: 'Wedding maroon pill button', x: 0.35, y: 0.79 },
  { file: 'site_07.png', element: 'Reception crimson background', x: 0.22, y: 0.42 },
  { file: 'site_07.png', element: 'Reception lavender date pill', x: 0.25, y: 0.58 },
  { file: 'site_07.png', element: 'Reception dark glass tile', x: 0.62, y: 0.58 },
  { file: 'site_07.png', element: 'Reception gold button', x: 0.5, y: 0.83 },
  { file: 'site_09.png', element: 'Guest Guide ivory background', x: 0.5, y: 0.42 },
  { file: 'site_09.png', element: 'Guest Guide card surface', x: 0.5, y: 0.6 },
  { file: 'site_11.png', element: 'Places / Moments background', x: 0.5, y: 0.2 },
  { file: 'site_13.png', element: 'Thank You cream background', x: 0.5, y: 0.4 },
];

const envTargets = [
  { file: 'env_01.png', element: 'Burgundy envelope body', x: 0.5, y: 0.6 },
  { file: 'env_01.png', element: 'Embossed pattern highlight', x: 0.22, y: 0.72 },
  { file: 'env_01.png', element: 'Fold edge gold hairline', x: 0.32, y: 0.72 },
  { file: 'env_01.png', element: 'Rose-gold / blush wax seal', x: 0.52, y: 0.91 },
  { file: 'env_07.png', element: 'Warm orange-gold light glow', x: 0.5, y: 0.88 },
  { file: 'env_08.png', element: 'Burst centre warm glow', x: 0.5, y: 0.75 },
];

const lines = [
  '# Reference Colour Audit',
  '',
  'Sampled using `sharp` (10x10 median region per target).',
  '',
  '## `reference/site`',
  '',
  '| Frame | Element | Hex |',
  '| :--- | :--- | :--- |',
];

for (const t of siteTargets) {
  const hex = await sampleMedian10x10(path.resolve('reference/site', t.file), t.x, t.y);
  lines.push(`| ${t.file} | ${t.element} | \`${hex}\` |`);
}

lines.push('', '## `reference/envelope`', '', '| Frame | Element | Hex |', '| :--- | :--- | :--- |');

for (const t of envTargets) {
  const hex = await sampleMedian10x10(path.resolve('reference/envelope', t.file), t.x, t.y);
  lines.push(`| ${t.file} | ${t.element} | \`${hex}\` |`);
}

await mkdir('docs', { recursive: true });
await writeFile('docs/colour-audit.md', lines.join('\n') + '\n', 'utf8');
console.log(lines.join('\n'));
