import { mkdir, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const IMAGES_ROOT = path.resolve(process.cwd(), 'public', 'images');
const SOURCE_COUPLE = path.join(IMAGES_ROOT, 'source', 'couple.jpg');
const COUPLE_OUT_DIR = path.join(IMAGES_ROOT, 'couple');
const OG_IMAGE_OUT = path.resolve(process.cwd(), 'public', 'og-image.jpg');

const SOURCE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png']);
const TARGET_WIDTHS = [640, 1200];

async function walkDirectory(dirPath) {
  const entries = await readdir(dirPath, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'source' || entry.name === 'couple') continue;
      files.push(...(await walkDirectory(fullPath)));
    } else if (SOURCE_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
      files.push(fullPath);
    }
  }

  return files;
}

async function optimizeImage(filePath) {
  const dir = path.dirname(filePath);
  const ext = path.extname(filePath);
  const baseName = path.basename(filePath, ext);
  const metadata = await sharp(filePath).metadata();
  const sourceWidth = metadata.width ?? 1200;

  for (const targetWidth of TARGET_WIDTHS) {
    const width = Math.min(targetWidth, sourceWidth);
    const suffix = targetWidth === 1200 ? '' : `-${targetWidth}w`;

    await sharp(filePath)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 82, effort: 5 })
      .toFile(path.join(dir, `${baseName}${suffix}.webp`));

    await sharp(filePath)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .avif({ quality: 62, effort: 5 })
      .toFile(path.join(dir, `${baseName}${suffix}.avif`));
  }

  console.log(`Optimized: ${path.relative(process.cwd(), filePath)}`);
}

async function generateCoupleCrops() {
  try {
    await stat(SOURCE_COUPLE);
  } catch {
    console.log('No public/images/source/couple.jpg found. Skipping couple crops.');
    return;
  }

  await mkdir(COUPLE_OUT_DIR, { recursive: true });

  const base = sharp(SOURCE_COUPLE).rotate();
  const meta = await base.metadata();
  const w = meta.width ?? 1080;
  const h = meta.height ?? 1920;

  const crops = [
    {
      name: 'couple-full',
      // Centre strip (x 30%-75%), full height
      region: {
        left: Math.round(w * 0.3),
        top: 0,
        width: Math.round(w * 0.45),
        height: h,
      },
    },
    {
      name: 'couple-close',
      // Tight on faces and shoulders
      region: {
        left: Math.round(w * 0.32),
        top: Math.round(h * 0.24),
        width: Math.round(w * 0.38),
        height: Math.round(h * 0.34),
      },
    },
    {
      name: 'couple-stairs',
      // Upper stairs + palm + sky, no people
      region: {
        left: Math.round(w * 0.15),
        top: 0,
        width: Math.round(w * 0.7),
        height: Math.round(h * 0.3),
      },
    },
    {
      name: 'couple-door',
      // Blue door texture detail on left edge
      region: {
        left: 0,
        top: Math.round(h * 0.22),
        width: Math.round(w * 0.28),
        height: Math.round(h * 0.56),
      },
    },
  ];

  for (const crop of crops) {
    for (const targetWidth of TARGET_WIDTHS) {
      const width = Math.min(targetWidth, crop.region.width);
      const suffix = targetWidth === 1200 ? '' : `-${targetWidth}w`;

      await sharp(SOURCE_COUPLE)
        .rotate()
        .extract(crop.region)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 84, effort: 5 })
        .toFile(path.join(COUPLE_OUT_DIR, `${crop.name}${suffix}.webp`));

      await sharp(SOURCE_COUPLE)
        .rotate()
        .extract(crop.region)
        .resize({ width, withoutEnlargement: true })
        .avif({ quality: 64, effort: 5 })
        .toFile(path.join(COUPLE_OUT_DIR, `${crop.name}${suffix}.avif`));
    }
    console.log(`Generated crop: ${crop.name}`);
  }

  // Generate OG image (1200x630) using couple-close on brick-red paper (#8A2B2B) with cream names
  const closeThumb = await sharp(SOURCE_COUPLE)
    .rotate()
    .extract(crops[1].region)
    .resize(420, 480, { fit: 'cover' })
    .jpeg({ quality: 90 })
    .toBuffer();

  const ogOverlaySvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect x="32" y="32" width="1136" height="566" fill="none" stroke="#C9A24B" stroke-opacity="0.6" stroke-width="1.5" />
    <text x="820" y="210" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" letter-spacing="7" fill="#C9A24B">WEDDING CELEBRATIONS OF</text>
    <line x1="760" y1="238" x2="880" y2="238" stroke="#C9A24B" stroke-opacity="0.7" stroke-width="1" />
    <text x="820" y="325" text-anchor="middle" font-family="Georgia, serif" font-size="62" fill="#EADCC0" letter-spacing="2">Rahul R &amp; Oviya S</text>
    <text x="820" y="395" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="26" fill="#CDBB9C">18 February 2027 · Sam Mahal, Chennai</text>
  </svg>`);

  await sharp({
    create: {
      width: 1200,
      height: 630,
      channels: 3,
      background: '#8A2B2B',
    },
  })
    .composite([
      { input: closeThumb, left: 75, top: 75 },
      { input: ogOverlaySvg, left: 0, top: 0 },
    ])
    .jpeg({ quality: 90 })
    .toFile(OG_IMAGE_OUT);

  console.log('Generated public/og-image.jpg');
}

async function main() {
  try {
    const info = await stat(IMAGES_ROOT);
    if (!info.isDirectory()) return;
  } catch {
    console.log('No public/images directory found. Skipping.');
    return;
  }

  await generateCoupleCrops();

  const files = await walkDirectory(IMAGES_ROOT);
  for (const file of files) {
    await optimizeImage(file);
  }
}

main().catch((error) => {
  console.error('Image optimization failed:', error);
  process.exit(1);
});
