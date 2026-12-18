import path from 'node:path';
import sharp from 'sharp';

const illDir = path.resolve(process.cwd(), 'public', 'images', 'illustrations');
const W = 1200;
const H = 2133;

// Mask mandapam strictly inside the inner arch opening so nothing peeks outside the wood arch
const archMaskSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <path d="M 240 ${Math.round(H * 0.91)} L 240 ${Math.round(H * 0.44)} A 360 390 0 0 1 960 ${Math.round(H * 0.44)} L 960 ${Math.round(H * 0.91)} Z" fill="#FFFFFF" />
</svg>`);

const mandapamMasked = await sharp(path.join(illDir, 'mandapam.jpg'))
  .resize(W, H, { fit: 'cover', position: 'south' })
  .composite([{ input: archMaskSvg, blend: 'dest-in' }])
  .png()
  .toBuffer();

// Key out the light ivory centre of arch.jpg
const { data, info } = await sharp(path.join(illDir, 'arch.jpg'))
  .resize(W, H, { fit: 'cover', position: 'center' })
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

for (let y = 0; y < info.height; y++) {
  for (let x = 0; x < info.width; x++) {
    const idx = (y * info.width + x) * 4;
    const r = data[idx];
    const g = data[idx + 1];
    const b = data[idx + 2];
    const inCentreX = x > info.width * 0.18 && x < info.width * 0.82;
    const inCentreY = y > info.height * 0.23 && y < info.height * 0.91;
    if (inCentreX && inCentreY && r > 205 && g > 195 && b > 175) {
      const lum = (r + g + b) / 3;
      const alpha = Math.max(0, Math.min(255, Math.round(((235 - lum) / 30) * 255)));
      data[idx + 3] = alpha;
    }
  }
}

const archOverlay = await sharp(data, {
  raw: { width: info.width, height: info.height, channels: 4 },
})
  .png()
  .toBuffer();

const compositeBuf = await sharp({
  create: { width: W, height: H, channels: 4, background: '#FBF4E4' },
})
  .composite([
    { input: mandapamMasked, left: 0, top: 0 },
    { input: archOverlay, left: 0, top: 0 },
  ])
  .png()
  .toBuffer();

for (const width of [640, 1200]) {
  const suffix = width === 1200 ? '' : `-${width}w`;
  await sharp(compositeBuf)
    .resize({ width })
    .webp({ quality: 84, effort: 5 })
    .toFile(path.join(illDir, `hero-temple${suffix}.webp`));
  await sharp(compositeBuf)
    .resize({ width })
    .avif({ quality: 64, effort: 5 })
    .toFile(path.join(illDir, `hero-temple${suffix}.avif`));
}

console.log('Regenerated clean hero-temple WebP & AVIF');
