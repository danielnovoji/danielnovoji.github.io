// Accessibility and layout check on the built site (run `npm run build` first).
// Serves dist/ with `astro preview`, then runs axe on every page in light and dark,
// at phone and desktop widths, and fails on any violation or sideways scrolling.

import { preview } from 'astro';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const PORT = 4399;
const base = `http://127.0.0.1:${PORT}`;
const pages = ['/', '/404.html'];
const viewports = [
  { name: 'phone', width: 375, height: 812 },
  { name: 'desktop', width: 1280, height: 900 },
];
const schemes = /** @type {const} */ (['light', 'dark']);

const server = await preview({ logLevel: 'error', server: { host: '127.0.0.1', port: PORT } });
const browser = await chromium.launch();
let failures = 0;

try {
  for (const vp of viewports) {
    for (const colorScheme of schemes) {
      const context = await browser.newContext({ viewport: vp, colorScheme, reducedMotion: 'reduce' });
      const page = await context.newPage();
      for (const path of pages) {
        const label = `${path} (${vp.name}, ${colorScheme})`;
        const res = await page.goto(base + path);
        if (!res || (path !== '/404.html' && !res.ok())) {
          console.error(`✗ ${label}: HTTP ${res?.status()}`);
          failures++;
          continue;
        }

        const { violations } = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
          .analyze();
        for (const v of violations) {
          failures++;
          console.error(`✗ ${label}: ${v.id} (${v.impact}) ${v.help}`);
          for (const node of v.nodes.slice(0, 5)) console.error(`    ${node.target.join(' ')}`);
        }

        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        if (overflow > 0) {
          failures++;
          console.error(`✗ ${label}: page scrolls sideways by ${overflow}px`);
        }

        if (!violations.length && overflow <= 0) console.log(`✓ ${label}`);
      }
      await context.close();
    }
  }
} finally {
  await browser.close();
  await server.stop();
}

if (failures) {
  console.error(`\n${failures} problem(s) found.`);
  process.exit(1);
}
console.log('\nNo accessibility violations.');
