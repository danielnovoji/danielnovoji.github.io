// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // A GitHub Pages user site lives at the domain root, so no `base` is needed.
  site: 'https://danielnovoji.github.io',
  devToolbar: { enabled: false },
  // One page with ~7 KB of CSS: inlining it saves a render-blocking request.
  build: { inlineStylesheets: 'always' },
});
