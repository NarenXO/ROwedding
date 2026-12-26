import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const envDir = path.resolve(process.cwd(), 'public', 'images', 'envelope');
const srcPath = path.join(envDir, 'back.png');
await mkdir(envDir, { recursive: true });

const W = 1080;
const H = 1874;
const FLAP_H = 440;

// Exact measured pixel seam of the temple gopuram top flap in back.png:
// Left edge: (0, 362), Center softly rounded tip: (540, 424), Right edge: (1080, 363)
const FLAP_CURVE = `M 0,362 L 516,421 Q 540,425 564,421 L ${W},363`;

// 1. Top flap (strictly 1080 x 440 with transparent area below the real V-edge seam)
const flapMaskSvg = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${FLAP_H}" viewBox="0 0 ${W} ${FLAP_H}">
    <path d="M 0,0 L ${W},0 L ${W},363 L 564,421 Q 540,425 516,421 L 0,362 Z" fill="#FFFFFF" />
  </svg>`,
);

const flapCrop = await sharp(srcPath)
  .extract({ left: 0, top: 0, width: W, height: FLAP_H })
  .ensureAlpha()
  .composite([{ input: await sharp(flapMaskSvg).png().toBuffer(), blend: 'dest-in' }])
  .webp({ quality: 88, alphaQuality: 95, effort: 5 })
  .toBuffer();

await sharp(flapCrop).toFile(path.join(envDir, 'flap-hinged.webp'));

// 2. Underside liner for the flipped-open top flap (warm champagne silk + hairline gold border)
const flapBackSvg = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${FLAP_H}" viewBox="0 0 ${W} ${FLAP_H}">
    <defs>
      <linearGradient id="silkLiner" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#EAD8B3" />
        <stop offset="45%" stop-color="#F7EFE0" />
        <stop offset="100%" stop-color="#E5D1A8" />
      </linearGradient>
      <linearGradient id="goldEdge" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#9E7428" />
        <stop offset="50%" stop-color="#DFBE74" />
        <stop offset="100%" stop-color="#9E7428" />
      </linearGradient>
      <clipPath id="flapShape">
        <path d="M 0,0 L ${W},0 L ${W},363 L 564,421 Q 540,425 516,421 L 0,362 Z" />
      </clipPath>
    </defs>
    <g clip-path="url(#flapShape)">
      <rect width="${W}" height="${FLAP_H}" fill="url(#silkLiner)" />
      <!-- Subtle diamond damask hint -->
      <path d="M 540,70 L 660,190 L 540,310 L 420,190 Z" fill="none" stroke="#C7A258" stroke-width="1.5" stroke-opacity="0.28" />
      <path d="M 540,105 L 625,190 L 540,275 L 455,190 Z" fill="none" stroke="#C7A258" stroke-width="1" stroke-opacity="0.22" />
      <circle cx="540" cy="190" r="36" fill="none" stroke="#C7A258" stroke-width="1.2" stroke-opacity="0.24" />
      <!-- Inner gold keyline following flap contour -->
      <path d="M 28,28 L ${W - 28},28 L ${W - 28},340 L 560,394 Q 540,397 520,394 L 28,339 Z" fill="none" stroke="#B68F46" stroke-width="1.5" stroke-opacity="0.45" />
      <!-- Outer gold seam rim -->
      <path d="${FLAP_CURVE}" fill="none" stroke="url(#goldEdge)" stroke-width="5" />
    </g>
  </svg>`,
);

await sharp(flapBackSvg)
  .webp({ quality: 86, alphaQuality: 95, effort: 5 })
  .toFile(path.join(envDir, 'flap-liner.webp'));

// 3. Lower pocket wall (1080 x 1920, transparent strictly above the V-edge seam so the card slides up inside)
const pocketMaskSvg = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <path d="${FLAP_CURVE} L ${W},${H} L 0,${H} Z" fill="#FFFFFF" />
  </svg>`,
);

const pocketEdgeSvg = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <defs>
      <linearGradient id="lipShadow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#140407" stop-opacity="0.65" />
        <stop offset="100%" stop-color="#140407" stop-opacity="0" />
      </linearGradient>
    </defs>
    <!-- Soft inner-lip gold bevel along the pocket mouth -->
    <path d="M 0,364 L 516,423 Q 540,427 564,423 L ${W},365" fill="none" stroke="#CFA95D" stroke-width="2" stroke-opacity="0.38" />
    <!-- Subtle depth vignette directly below the pocket opening -->
    <path d="${FLAP_CURVE} L ${W},415 L 540,475 L 0,415 Z" fill="url(#lipShadow)" />
  </svg>`,
);

const pocketBuf = await sharp(srcPath)
  .extract({ left: 0, top: 0, width: W, height: H })
  .ensureAlpha()
  .composite([{ input: await sharp(pocketEdgeSvg).png().toBuffer(), blend: 'over' }])
  .composite([{ input: await sharp(pocketMaskSvg).png().toBuffer(), blend: 'dest-in' }])
  .webp({ quality: 86, alphaQuality: 95, effort: 5 })
  .toBuffer();

await sharp(pocketBuf).toFile(path.join(envDir, 'pocket-hinged.webp'));

const stats = await Promise.all([
  sharp(path.join(envDir, 'flap-hinged.webp')).metadata(),
  sharp(path.join(envDir, 'flap-liner.webp')).metadata(),
  sharp(path.join(envDir, 'pocket-hinged.webp')).metadata(),
]);

console.log('Generated hinged envelope assets:', stats.map((s) => `${s.width}x${s.height}`));
