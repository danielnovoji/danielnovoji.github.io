// Generates the favicon set and the Open Graph share image into public/.
// Run with `npm run icons` after changing the name, title or photo; the outputs are committed,
// so the CI build doesn't depend on which fonts the runner has.

import { readFile, writeFile, readdir } from 'node:fs/promises';
import sharp from 'sharp';

const ACCENT = '#0f766e';
const ACCENT_LIGHT = '#2dd4bf';
const out = (name) => new URL(`../public/${name}`, import.meta.url);

const monogram = (size, radius) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="${radius}" fill="${ACCENT}"/>
  <text x="32" y="42.5" text-anchor="middle" font-family="Arial, Helvetica, sans-serif"
        font-size="28" font-weight="700" letter-spacing="-0.5" fill="#ffffff">DN</text>
</svg>`;

// SVG favicon: what modern browsers use.
await writeFile(out('favicon.svg'), monogram(64, 14).trim() + '\n');

// apple-touch-icon: iOS adds its own rounding, so the square is full-bleed.
await sharp(Buffer.from(monogram(180, 0))).png().toFile(out('apple-touch-icon.png').pathname);

// favicon.ico for browsers and crawlers that ask for it by name. An ICO file can hold PNGs,
// so this is a 6-byte header, one 16-byte entry per size, then the PNG bytes.
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => sharp(Buffer.from(monogram(s, 14))).png().toBuffer()));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, i) => {
  const e = 6 + 16 * i;
  header.writeUInt8(s, e);
  header.writeUInt8(s, e + 1);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(pngs[i].length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += pngs[i].length;
});
await writeFile(out('favicon.ico'), Buffer.concat([header, ...pngs]));

// Open Graph image, 1200x630. If a photo is in src/assets/, it goes on the right in a circle.
const assets = new URL('../src/assets/', import.meta.url);
const photoName = (await readdir(assets).catch(() => [])).find((f) => /^photo\.(jpe?g|png|webp)$/i.test(f));
const PHOTO = 300;
// The name has to fit left of the photo when there is one.
const nameSize = photoName ? 58 : 68;

const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0e1216"/>
  <rect width="16" height="630" fill="${ACCENT_LIGHT}"/>
  <g font-family="Arial, Helvetica, sans-serif">
    <text x="96" y="250" font-size="${nameSize}" font-weight="700" fill="#e6e9ed">Daniel Novojilovsky</text>
    <text x="96" y="322" font-size="40" font-weight="700" fill="${ACCENT_LIGHT}">Software Engineer · Israel</text>
    <text x="96" y="392" font-size="30" fill="#a4adb9">C/C++ and Linux systems</text>
    <text x="96" y="436" font-size="30" fill="#a4adb9">Full-stack with React and Node.js</text>
    <text x="96" y="540" font-size="26" fill="#e6e9ed">danielnovoji.github.io</text>
  </g>
</svg>`;

const layers = [];
if (photoName) {
  const mask = Buffer.from(
    `<svg width="${PHOTO}" height="${PHOTO}"><circle cx="${PHOTO / 2}" cy="${PHOTO / 2}" r="${PHOTO / 2}"/></svg>`,
  );
  const photo = await sharp(await readFile(new URL(photoName, assets)))
    .resize(PHOTO, PHOTO, { fit: 'cover', position: 'attention' })
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toBuffer();
  layers.push({ input: photo, left: 1200 - 96 - PHOTO, top: (630 - PHOTO) / 2 });
}

await sharp(Buffer.from(og)).composite(layers).png({ compressionLevel: 9 }).toFile(out('og.png').pathname);

console.log(`Icons and og.png written${photoName ? ` (with ${photoName})` : ' (no photo found)'}.`);
