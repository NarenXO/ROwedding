import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const envDir = path.resolve(process.cwd(), 'public', 'images', 'envelope');
await mkdir(envDir, { recursive: true });
await mkdir('docs', { recursive: true });

const W = 1080;
const H = 1920;
const CX = W / 2;
const CY = H / 2;

// Crop strictly inside the burgundy & gold-foil envelope artwork (no outer studio margin)
const envelopeArtPath =
  'C:/Users/oviya/.gemini/antigravity/brain/88375576-63e6-4c2e-a748-d7ffa12769ad/luxury_south_indian_wedding_envelope_1797598663547.jpg';
const artMeta = await sharp(envelopeArtPath).metadata();
const aw = artMeta.width ?? 1080;
const ah = artMeta.height ?? 1920;

const burgundyBase = await sharp(envelopeArtPath)
  .extract({
    left: Math.round(aw * 0.145),
    top: Math.round(ah * 0.21),
    width: Math.round(aw * 0.71),
    height: Math.round(ah * 0.6),
  })
  .resize(W, H, { fit: 'cover' })
  .png()
  .toBuffer();

const foilOrnamentSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="goldFoil" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#E8C547" />
      <stop offset="50%" stop-color="#C59B38" />
      <stop offset="100%" stop-color="#9A7520" />
    </linearGradient>
  </defs>
  <rect x="24" y="24" width="${W - 48}" height="${H - 48}" rx="12" fill="none" stroke="url(#goldFoil)" stroke-width="2.5" stroke-opacity="0.6" />
</svg>`);

// 1. back.png
const foilBuf = await sharp(foilOrnamentSvg).resize(W, H).png().toBuffer();
const backBuf = await sharp(burgundyBase)
  .composite([{ input: foilBuf, left: 0, top: 0 }])
  .png()
  .toBuffer();
await sharp(backBuf).toFile(path.join(envDir, 'back.png'));

// 2. liner.png (ivory with fine gold kolam geometric pattern)
const linerSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#FBF4E4" />
  <rect x="36" y="36" width="${W - 72}" height="${H - 72}" fill="none" stroke="#C59B38" stroke-width="2" stroke-opacity="0.6" />
  <g fill="none" stroke="#C59B38" stroke-opacity="0.32" stroke-width="1.5">
    <circle cx="${CX}" cy="${CY * 0.55}" r="180" />
    <circle cx="${CX}" cy="${CY * 0.55}" r="120" />
    <polygon points="${CX},${CY * 0.55 - 220} ${CX + 180},${CY * 0.55} ${CX},${CY * 0.55 + 220} ${CX - 180},${CY * 0.55}" />
  </g>
</svg>`);
await sharp(linerSvg).png().toFile(path.join(envDir, 'liner.png'));

// Helper for X-fold triangular panel masks
async function makePanel(name, polygonPoints, seamLine) {
  const maskSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <polygon points="${polygonPoints}" fill="#FFFFFF" />
  </svg>`);
  const seamSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#E8C547" />
        <stop offset="100%" stop-color="#A87E22" />
      </linearGradient>
    </defs>
    ${seamLine}
  </svg>`);

  const masked = await sharp(backBuf)
    .composite([{ input: await sharp(maskSvg).resize(W, H).png().toBuffer(), blend: 'dest-in' }])
    .png()
    .toBuffer();

  const finalPanel = await sharp(masked)
    .composite([{ input: await sharp(seamSvg).resize(W, H).png().toBuffer(), left: 0, top: 0 }])
    .png()
    .toBuffer();

  await sharp(finalPanel).toFile(path.join(envDir, `${name}.png`));
  return finalPanel;
}

// 3. flap.png (top triangle pointing to centre + gopuram motif)
const flapBuf = await makePanel(
  'flap',
  `0,0 ${W},0 ${CX},${CY}`,
  `<polyline points="0,0 ${CX},${CY} ${W},0" fill="none" stroke="url(#g)" stroke-width="4" />
   <path d="M ${CX - 120} 180 L ${CX} 60 L ${CX + 120} 180 Z" fill="none" stroke="url(#g)" stroke-width="2" stroke-opacity="0.7" />`,
);

// 4. left.png, right.png, bottom.png
const leftBuf = await makePanel(
  'left',
  `0,0 ${CX},${CY} 0,${H}`,
  `<polyline points="0,0 ${CX},${CY} 0,${H}" fill="none" stroke="url(#g)" stroke-width="3.5" />`,
);
const rightBuf = await makePanel(
  'right',
  `${W},0 ${CX},${CY} ${W},${H}`,
  `<polyline points="${W},0 ${CX},${CY} ${W},${H}" fill="none" stroke="url(#g)" stroke-width="3.5" />`,
);
const bottomBuf = await makePanel(
  'bottom',
  `0,${H} ${CX},${CY} ${W},${H}`,
  `<polyline points="0,${H} ${CX},${CY} ${W},${H}" fill="none" stroke="url(#g)" stroke-width="4" />`,
);

// 5. seal.png (antique gold wax seal, R & O monogram, raised rim)
const sealSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="wax" cx="38%" cy="32%" r="65%">
      <stop offset="0%" stop-color="#F7DF9C" />
      <stop offset="48%" stop-color="#C9A24B" />
      <stop offset="100%" stop-color="#7D5C1B" />
    </radialGradient>
    <filter id="drop" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#000000" flood-opacity="0.55" />
    </filter>
  </defs>
  <g filter="url(#drop)">
    <circle cx="${CX}" cy="${CY}" r="112" fill="url(#wax)" stroke="#F5E4B2" stroke-width="3" />
    <circle cx="${CX}" cy="${CY}" r="88" fill="none" stroke="#5A3E0C" stroke-opacity="0.4" stroke-width="2" />
    <text x="${CX}" y="${CY + 16}" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="52" letter-spacing="4" fill="#3B2406">R &amp; O</text>
  </g>
</svg>`);
const sealBuf = await sharp(sealSvg).resize(W, H).png().toBuffer();
await sharp(sealBuf).toFile(path.join(envDir, 'seal.png'));

// 6. card.png (ivory invitation card, gold border, Rahul R Weds Oviya S)
const cardSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect x="70" y="140" width="${W - 140}" height="${H - 280}" rx="12" fill="#FBF4E4" stroke="#C59B38" stroke-width="3" />
  <rect x="92" y="162" width="${W - 184}" height="${H - 324}" rx="8" fill="none" stroke="#C59B38" stroke-opacity="0.45" stroke-width="1.5" />
  <text x="${CX}" y="680" text-anchor="middle" font-family="Georgia, serif" font-size="78" fill="#4A121D" letter-spacing="3">Rahul R</text>
  <text x="${CX}" y="775" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="48" fill="#C59B38">Weds</text>
  <text x="${CX}" y="875" text-anchor="middle" font-family="Georgia, serif" font-size="78" fill="#4A121D" letter-spacing="3">Oviya S</text>
</svg>`);
await sharp(cardSvg).png().toFile(path.join(envDir, 'card.png'));

// Composite all closed-envelope layers into docs/envelope-composite.png
const fullComposite = await sharp(backBuf)
  .composite([
    { input: leftBuf, left: 0, top: 0 },
    { input: rightBuf, left: 0, top: 0 },
    { input: bottomBuf, left: 0, top: 0 },
    { input: flapBuf, left: 0, top: 0 },
    { input: sealBuf, left: 0, top: 0 },
  ])
  .png()
  .toBuffer();

await sharp(fullComposite)
  .resize(540, 960)
  .png()
  .toFile('docs/envelope-composite.png');

console.log('Generated all 1080x1920 envelope layers and docs/envelope-composite.png');
