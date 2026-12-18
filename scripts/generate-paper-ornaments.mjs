import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const artDir = path.resolve(process.cwd(), 'public', 'images', 'art');
await mkdir(artDir, { recursive: true });

const flourish1Svg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="512" height="256" viewBox="0 0 512 256">
  <g fill="none" stroke="#C9A24B" stroke-width="2" stroke-linecap="round">
    <path d="M40 160 C90 100, 160 110, 210 150 C250 182, 300 175, 340 130 C375 90, 430 95, 472 140" />
    <path d="M90 120 Q110 85 145 98 Q125 125 90 120 Z" />
    <path d="M350 120 Q375 78 415 92 Q390 125 350 120 Z" />
    <circle cx="256" cy="145" r="5" fill="#C9A24B" />
  </g>
</svg>`);

const flourish2Svg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="512" height="256" viewBox="0 0 512 256">
  <g fill="none" stroke="#C9A24B" stroke-width="2" stroke-linecap="round">
    <path d="M56 128 Q140 60 256 128 T456 128" />
    <path d="M120 140 Q150 175 190 150" />
    <path d="M322 106 Q362 82 392 116" />
    <circle cx="256" cy="128" r="4" fill="#C9A24B" />
  </g>
</svg>`);

const monogramSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="512" height="256" viewBox="0 0 512 256">
  <text x="256" y="160" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="124" letter-spacing="10" fill="#EADCC0">R &amp; O</text>
</svg>`);

// Subtle tileable brick-red paper grain (512x512)
const size = 512;
const pixels = Buffer.alloc(size * size * 3);
let seed = 1337;
const rand = () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

for (let i = 0; i < size * size; i++) {
  const n = (rand() - 0.5) * 18;
  pixels[i * 3] = Math.max(0, Math.min(255, Math.round(138 + n)));
  pixels[i * 3 + 1] = Math.max(0, Math.min(255, Math.round(43 + n * 0.45)));
  pixels[i * 3 + 2] = Math.max(0, Math.min(255, Math.round(43 + n * 0.45)));
}

await Promise.all([
  sharp(flourish1Svg).png().toFile(path.join(artDir, 'flourish-1.png')),
  sharp(flourish2Svg).png().toFile(path.join(artDir, 'flourish-2.png')),
  sharp(monogramSvg).png().toFile(path.join(artDir, 'monogram-ro.png')),
  sharp(pixels, { raw: { width: size, height: size, channels: 3 } })
    .webp({ quality: 82 })
    .toFile(path.join(artDir, 'paper.webp')),
]);

console.log('Generated flourish-1.png, flourish-2.png, monogram-ro.png, paper.webp');
