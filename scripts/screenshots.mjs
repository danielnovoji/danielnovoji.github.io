// Full-page screenshots of the built site for review: phone and desktop, light and dark.
// Usage: npm run build && npm run screenshots -- [output-dir]   (default: screenshots/)

import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { preview } from 'astro';
import { chromium } from 'playwright';

const PORT = 4398;
const outDir = resolve(process.argv[2] ?? 'screenshots');
await mkdir(outDir, { recursive: true });

const server = await preview({ logLevel: 'error', server: { host: '127.0.0.1', port: PORT } });
const browser = await chromium.launch();
try {
  for (const vp of [
    { name: '375', width: 375, height: 812 },
    { name: '1280', width: 1280, height: 900 },
  ]) {
    for (const colorScheme of /** @type {const} */ (['light', 'dark'])) {
      const context = await browser.newContext({ viewport: vp, colorScheme, deviceScaleFactor: 1 });
      const page = await context.newPage();
      await page.goto(`http://127.0.0.1:${PORT}/`);
      const file = `${outDir}/home-${vp.name}-${colorScheme}.png`;
      await page.screenshot({ path: file, fullPage: true });
      console.log(file);
      await context.close();
    }
  }
} finally {
  await browser.close();
  await server.stop();
}
