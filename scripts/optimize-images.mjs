import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const IMAGES_ROOT = path.resolve(process.cwd(), 'public', 'images');
const SOURCE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png']);
const TARGET_WIDTHS = [640, 1200];

async function walkDirectory(dirPath) {
  const entries = await readdir(dirPath, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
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

    const webpPath = path.join(dir, `${baseName}${suffix}.webp`);
    const avifPath = path.join(dir, `${baseName}${suffix}.avif`);

    await sharp(filePath)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 82, effort: 5 })
      .toFile(webpPath);

    await sharp(filePath)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .avif({ quality: 62, effort: 5 })
      .toFile(avifPath);
  }

  console.log(`Optimized: ${path.relative(process.cwd(), filePath)}`);
}

async function main() {
  try {
    const info = await stat(IMAGES_ROOT);
    if (!info.isDirectory()) return;
  } catch {
    console.log('No public/images directory found. Skipping.');
    return;
  }

  const files = await walkDirectory(IMAGES_ROOT);

  if (files.length === 0) {
    console.log('No source images (.jpg, .jpeg, .png) found in public/images.');
    return;
  }

  for (const file of files) {
    await optimizeImage(file);
  }

  console.log(`Done. Processed ${files.length} image(s).`);
}

main().catch((error) => {
  console.error('Image optimization failed:', error);
  process.exit(1);
});
