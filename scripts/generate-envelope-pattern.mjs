import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const outDir = path.resolve(process.cwd(), 'public', 'images', 'envelope');
await mkdir(outDir, { recursive: true });

const svg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
  <rect width="400" height="400" fill="none" />
  <g fill="none" stroke="#E8C547" stroke-opacity="0.32" stroke-width="1.2">
    <circle cx="100" cy="100" r="28" />
    <circle cx="100" cy="100" r="15" />
    <path d="M100 58 Q120 80 100 100 Q80 80 100 58 Z M100 142 Q120 120 100 100 Q80 120 100 142 Z M58 100 Q80 120 100 100 Q80 80 58 100 Z M142 100 Q120 120 100 100 Q120 80 142 100 Z" />
    <circle cx="300" cy="300" r="28" />
    <circle cx="300" cy="300" r="15" />
    <path d="M300 258 Q320 280 300 300 Q280 280 300 258 Z M300 342 Q320 320 300 300 Q280 320 300 342 Z M258 300 Q280 320 300 300 Q280 280 258 300 Z M342 300 Q320 320 300 300 Q320 280 342 300 Z" />
    <path d="M0 200 Q100 150 200 200 T400 200" stroke-opacity="0.2" />
    <path d="M200 0 Q150 100 200 200 T200 400" stroke-opacity="0.2" />
  </g>
</svg>`);

await sharp(svg).webp({ quality: 86 }).toFile(path.join(outDir, 'pattern.webp'));
console.log('Generated public/images/envelope/pattern.webp');
