# directory

A landing page for the apps I've built with Claude, each with a screenshot and a short teaser.

**Live:** https://lesps.github.io/directory/

## What's here

- `index.html`: the page. Each app is an `<article class="card">` with a screenshot, a teaser, a link to the app and a link to its source. `data-kind` (`game`, `reading` or `tool`) drives the filter buttons at the top. Apps that are installable web apps (a manifest and service worker) carry `data-install` and an "Installs like an app" badge linking to the `#install` section, which has the steps for iPhone, Android and desktop.
- `style.css`: all styling. Light and dark follow the visitor's system setting via `light-dark()`. Each card sets its own `--tint` (screenshot panel and tag background) and `--ink` (tag text) inline.
- `img/`: phone-size screenshots (600×900 WebP) of each live app, named after its repo, and `og.png`, the 1200×630 link-preview image.
- `scripts/check.mjs`: sanity check that every card has an existing screenshot, alt text, an app link and a source link, and that `data-install` and the install badge always appear together. Runs in CI (`.github/workflows/check.yml`) on every pull request and push to `main`.

No build step: `.github/workflows/pages.yml` runs the check and deploys the repo root to GitHub Pages on every push to `main`. Fonts (Fraunces and Inter) load from Google Fonts with system fallbacks.

## Adding an app

1. Save a 600×900 screenshot of the live app as `img/<repo>.webp`.
2. Copy an existing `<article class="card">` in `index.html`, then change the links, the alt text, the teaser, `data-kind`, `--tint` and `--ink`. Keep `data-install` and the badge only if the app installs (has a web manifest and service worker), and update the count in the hero's "Six of them install" line.
3. Run `node scripts/check.mjs`.
