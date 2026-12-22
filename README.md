# danielnovoji.github.io

My portfolio site: https://danielnovoji.github.io

A single static page built with [Astro](https://astro.build) and TypeScript. It ships plain HTML and CSS,
with no client-side JavaScript.

## Editing content

Everything the page says lives in two typed files. The components hold no text.

- `src/data/profile.ts`: header, about, experience, education, skills, contact
- `src/data/projects.ts`: featured projects and the smaller cards

## Running it

Needs Node 26 (see `.nvmrc`). With nvm, `nvm install && nvm use` in this folder picks it up.

```bash
npm ci
npm run dev          # http://localhost:4321
npm run build        # type-check (astro check), then build to dist/
npm run test:a11y    # axe on the built pages, phone and desktop, light and dark
npm run screenshots  # full-page screenshots of the build, into screenshots/
npm run icons        # regenerate favicons and the share image in public/
```

`test:a11y` and `screenshots` need a Playwright browser once: `npx playwright install chromium`.

## Deploying

Every push to `main` runs `.github/workflows/deploy.yml`: build, link check (lychee), accessibility check
(axe), then deploy to GitHub Pages. If a check fails, nothing is deployed. Actions are pinned to commit SHAs.
