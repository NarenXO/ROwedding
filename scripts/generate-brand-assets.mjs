import fs from 'node:fs';
import sharp from 'sharp';

const iconSvg = fs.readFileSync('public/favicon.svg');
const ogSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#38111B" />
  <rect x="32" y="32" width="1136" height="566" fill="none" stroke="#C7AA73" stroke-opacity="0.7" stroke-width="1.5" />
  <rect x="818" y="20" width="360" height="590" fill="#F7F1E5" stroke="#C7AA73" stroke-width="2" />
  <rect x="828" y="30" width="340" height="570" fill="none" stroke="#A98955" stroke-opacity="0.55" stroke-width="1" />
  <text x="96" y="174" font-family="Arial, sans-serif" font-size="17" letter-spacing="7" fill="#DFC99B">WEDDING INVITATION</text>
  <path d="M96 204h112m20 0h18m20 0h112" fill="none" stroke="#C7AA73" stroke-opacity="0.7" />
  <text x="92" y="304" font-family="Georgia, serif" font-size="67" font-weight="600" fill="#F8F1E4">Rahul R</text>
  <text x="96" y="378" font-family="Georgia, serif" font-style="italic" font-size="38" fill="#D2B77E">weds</text>
  <text x="92" y="464" font-family="Georgia, serif" font-size="67" font-weight="600" fill="#F8F1E4">Oviya S</text>
  <text x="96" y="530" font-family="Arial, sans-serif" font-size="22" font-weight="600" letter-spacing="1" fill="#F8F1E4">18 February 2027 · 9:00 AM</text>
  <text x="96" y="566" font-family="Arial, sans-serif" font-size="17" fill="#DFC99B">Sam Mahal · Ambattur, Chennai</text>
</svg>`);

const templeArch = await sharp('public/images/illustrations/arch.webp')
  .resize(330, 566, { fit: 'contain' })
  .png()
  .toBuffer();

await Promise.all([
  sharp(iconSvg).resize(180, 180).png().toFile('public/apple-touch-icon.png'),
  sharp(iconSvg).resize(192, 192).png().toFile('public/icon-192.png'),
  sharp(iconSvg).resize(512, 512).png().toFile('public/icon-512.png'),
  sharp(ogSvg)
    .composite([{ input: templeArch, left: 833, top: 32 }])
    .jpeg({ quality: 90 })
    .toFile('public/og-image.jpg'),
]);

console.log('Brand assets generated.');
