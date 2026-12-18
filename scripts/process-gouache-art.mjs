import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const artDir = path.resolve(process.cwd(), 'public', 'images', 'art');
await mkdir(artDir, { recursive: true });
await mkdir('docs', { recursive: true });

const BRAIN = 'C:/Users/oviya/.gemini/antigravity/brain/88375576-63e6-4c2e-a748-d7ffa12769ad';

const sources = [
  { name: 'couple-window', src: `${BRAIN}/tamil_couple_temple_window_final_1797596674591.jpg` },
  { name: 'gopuram', src: `${BRAIN}/tamil_temple_gopuram_1797596620987.jpg` },
  { name: 'mandapam', src: `${BRAIN}/south_indian_mandapam_flat_1797596647749.jpg` },
  { name: 'palms', src: `${BRAIN}/south_indian_palm_cluster_1797596622593.jpg` },
  { name: 'leaves', src: `${BRAIN}/banana_leaf_jasmine_1797596639936.jpg` },
  { name: 'lamp-kolam', src: `${BRAIN}/kuthuvilakku_gouache_1797596640240.jpg` },
  { name: 'arches', src: `${BRAIN}/indian_sandstone_arched_window_1797596641204.jpg` },
  { name: 'groom-outfit', src: `${BRAIN}/groom_veshti_angavastram_1797596643814.jpg` },
  { name: 'bride-outfit', src: `${BRAIN}/kanjivaram_saree_gouache_1797596657473.jpg` },
];

async function makeTransparentPngAndVariants(name, srcPath) {
  const { data, info } = await sharp(srcPath)
    .resize({ width: 900, height: 900, fit: 'inside', withoutEnlargement: true })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  // Flood-fill / edge-aware white background removal from corners + near-white outer pixels
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const min = Math.min(r, g, b);
    const max = Math.max(r, g, b);
    // Pure or near-white low-saturation background -> transparent
    if (min > 236 && max - min < 18) {
      const alpha = Math.max(0, Math.min(255, Math.round(((248 - min) / 12) * 255)));
      data[i + 3] = alpha;
    }
  }

  const pngBuf = await sharp(data, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .png()
    .toBuffer();

  await sharp(pngBuf).toFile(path.join(artDir, `${name}.png`));
  await sharp(pngBuf).webp({ quality: 84 }).toFile(path.join(artDir, `${name}.webp`));
  await sharp(pngBuf).avif({ quality: 64 }).toFile(path.join(artDir, `${name}.avif`));
  console.log(`Processed ${name}`);
}

for (const item of sources) {
  await makeTransparentPngAndVariants(item.name, item.src);
}

// Convert flourishes & monogram to WebP/AVIF as well
for (const name of ['flourish-1', 'flourish-2', 'monogram-ro']) {
  const p = path.join(artDir, `${name}.png`);
  await sharp(p).webp({ quality: 86 }).toFile(path.join(artDir, `${name}.webp`));
  await sharp(p).avif({ quality: 66 }).toFile(path.join(artDir, `${name}.avif`));
}

// Build contact sheet (4x3 grid on #8A2B2B brick-red paper)
const allNames = [
  'couple-window',
  'gopuram',
  'mandapam',
  'palms',
  'leaves',
  'lamp-kolam',
  'arches',
  'groom-outfit',
  'bride-outfit',
  'flourish-1',
  'flourish-2',
  'monogram-ro',
];

const cellW = 300;
const cellH = 300;
const composites = [];

for (let idx = 0; idx < allNames.length; idx++) {
  const col = idx % 4;
  const row = Math.floor(idx / 4);
  const thumb = await sharp(path.join(artDir, `${allNames[idx]}.png`))
    .resize(260, 260, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  composites.push({
    input: thumb,
    left: col * cellW + 20,
    top: row * cellH + 20,
  });
}

await sharp({
  create: {
    width: cellW * 4,
    height: cellH * 3,
    channels: 4,
    background: '#8A2B2B',
  },
})
  .composite(composites)
  .png()
  .toFile('docs/art-contact-sheet.png');

console.log('Generated docs/art-contact-sheet.png');
