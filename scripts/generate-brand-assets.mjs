import fs from 'node:fs';
import sharp from 'sharp';

const iconSvg = fs.readFileSync('public/favicon.svg');
const ogSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0E0E10" />
  <rect x="40" y="40" width="1120" height="550" fill="none" stroke="#C9A96E" stroke-opacity="0.35" stroke-width="1.5" />
  <text x="600" y="210" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" letter-spacing="8" fill="#C9A96E">WEDDING INVITATION</text>
  <line x1="540" y1="245" x2="660" y2="245" stroke="#C9A96E" stroke-opacity="0.4" stroke-width="1" />
  <text x="600" y="335" text-anchor="middle" font-family="Georgia, serif" font-size="76" fill="#F4EFE6" letter-spacing="4">Rahul R &amp; Oviya S</text>
  <text x="600" y="415" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="28" fill="#C8C0B4">18 February 2027  •  Sam Mahal, Chennai</text>
</svg>`);

await Promise.all([
  sharp(iconSvg).resize(180, 180).png().toFile('public/apple-touch-icon.png'),
  sharp(iconSvg).resize(192, 192).png().toFile('public/icon-192.png'),
  sharp(iconSvg).resize(512, 512).png().toFile('public/icon-512.png'),
  sharp(ogSvg).jpeg({ quality: 90 }).toFile('public/og-image.jpg'),
]);

console.log('Brand assets generated.');
