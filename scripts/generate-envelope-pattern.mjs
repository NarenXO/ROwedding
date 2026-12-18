import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const outDir = path.resolve(process.cwd(), 'public', 'images', 'envelope');
await mkdir(outDir, { recursive: true });

// Symmetric embossed rose, leaf, and vine relief pattern for left & right panels
const patternSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800">
  <defs>
    <filter id="emboss" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="1.5" stdDeviation="1.2" flood-color="#0E0305" flood-opacity="0.85" />
      <feDropShadow dx="0" dy="-1" stdDeviation="0.8" flood-color="#6B2B31" flood-opacity="0.55" />
    </filter>
    <g id="floral-cluster" filter="url(#emboss)">
      <!-- Main Rose -->
      <g transform="translate(95, 360)">
        <circle cx="0" cy="0" r="38" fill="#290D10" stroke="#5A2228" stroke-width="1.2" />
        <path d="M-24,-10 C-10,-32 18,-30 26,-8 C32,10 18,30 -4,28 C-24,26 -32,6 -24,-10 Z" fill="#311316" stroke="#68292F" stroke-width="1" />
        <path d="M-16,-6 C-6,-22 14,-20 18,-4 C22,10 10,20 -4,18 C-16,16 -20,4 -16,-6 Z" fill="#290D10" stroke="#753137" stroke-width="0.9" />
        <path d="M-8,-3 C-2,-11 8,-9 10,-1 C11,6 4,11 -3,9 C-9,7 -11,1 -8,-3 Z" fill="#311316" stroke="#853B42" stroke-width="0.8" />
        <!-- Leaves around rose -->
        <path d="M-36,-16 C-60,-34 -74,-22 -64,-2 C-54,10 -40,4 -36,-16 Z" fill="#260B0E" stroke="#62252B" stroke-width="0.9" />
        <path d="M-26,28 C-48,46 -42,68 -20,62 C-6,58 -10,38 -26,28 Z" fill="#260B0E" stroke="#62252B" stroke-width="0.9" />
        <path d="M22,-30 C34,-54 58,-54 54,-32 C50,-16 32,-18 22,-30 Z" fill="#260B0E" stroke="#62252B" stroke-width="0.9" />
        <!-- Vine & buds -->
        <path d="M-10,-38 Q-28,-90 -6,-145 Q12,-185 -12,-230" fill="none" stroke="#5A2228" stroke-width="1.4" />
        <path d="M-14,-115 C-34,-128 -36,-146 -18,-142 C-8,-140 -6,-126 -14,-115 Z" fill="#290D10" stroke="#68292F" stroke-width="0.8" />
        <path d="M2,-175 C22,-188 24,-206 6,-202 C-4,-200 -4,-186 2,-175 Z" fill="#290D10" stroke="#68292F" stroke-width="0.8" />
        <path d="M-6,38 Q-22,105 4,165 Q24,210 -8,260" fill="none" stroke="#5A2228" stroke-width="1.4" />
        <circle cx="-14" cy="115" r="14" fill="#290D10" stroke="#68292F" stroke-width="0.9" />
        <circle cx="8" cy="195" r="18" fill="#290D10" stroke="#68292F" stroke-width="0.9" />
      </g>
    </g>
  </defs>
  <rect width="600" height="800" fill="none" />
  <!-- Left panel relief -->
  <use href="#floral-cluster" />
  <!-- Mirrored right panel relief -->
  <g transform="translate(600, 0) scale(-1, 1)">
    <use href="#floral-cluster" />
  </g>
</svg>`;

await writeFile(path.join(outDir, 'pattern.svg'), patternSvg, 'utf8');
await sharp(Buffer.from(patternSvg)).webp({ quality: 90 }).toFile(path.join(outDir, 'pattern.webp'));
console.log('Generated public/images/envelope/pattern.svg and pattern.webp');
