# Novik Nexus

Bilingual corporate website, built with React, TypeScript and Vite. Node 24 and npm are sufficient. No API credentials are required.

## Local review

1. Run `npm ci`, then `npm run lint` and `npm run build`.
2. Run `npm run preview -- --port 4179`. Open http://127.0.0.1:4179/ or http://127.0.0.1:4179/es/.
3. Run `npm test` with Chrome installed. The test serves dist from disk in an isolated browser. With WebKit installed for Playwright, also run `node scripts/verify.mjs --webkit`.

The Vite preview and development servers omit the Google loader. The production files in dist include the actual tag. Use the preview command for local review. The test browser intercepts the Google request and inspects the queue without sending any hits. Never use real case data for testing.

## Editing

- Edit src/content.ts, src/App.tsx and src/components for copy, layout and line studies. The React components are rendered at build time. There is no client-side React hydration. Run npm run generate after editing templates in development.
- scripts/generate.tsx creates the homepages and bilingual project profiles, the public legal pages from the bilingual originals in legal/, the sitemap, llms.txt and the illustrations. src/main.ts provides optional playback, navigation and preference controls. src/measurement.html preserves the original Google tag. Do not duplicate it in the runtime.
- The HTML inputs and generated legal pages are build outputs. The original hero is public/pexels-cottonbro-8090293.jpg. The two H.264 loops and WebP posters are already included. To reproduce them locally, run scripts/render.py with Python 3.12, NumPy, OpenCV and imageio-ffmpeg. This is separate from the website build.
- scripts/capture.mjs uses the local preview on port 4179 and Chrome to generate two social cards in public/ and visual review files in output/playwright/. Rebuild after changing social cards.
- Product references are https://novik.ai/, https://periovox.ai/ and https://chromic.ai/. Chromic uses its own /assets/logo-stacked-vector.svg?v=contrast-2. Implantik uses the supplied original JPEG. Describe Implantik as a project in development until release is confirmed.

## Animation and brand assets

- The Novik Nexus mark reuses the supplied PNG. The inline filter in src/App.tsx applies #800020 to the first N. The second N is white on dark backgrounds. scripts/verify.mjs samples pixels from the displayed header and footer.
- src/lines.ts defines five illustrations. scripts/generate.tsx renders the still frames as SVG. src/motion.ts uses the same geometry for the finite canvas animations. Dermik is a research project and uses typographic lettering until an official logo is supplied.
- The globe uses a local point grid derived from [Natural Earth 1:110m land](https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/) in the public domain. Country centres and regions are adapted from [mledoze/countries](https://github.com/mledoze/countries) under [ODbL 1.0](public/countries-data-license.txt), with local adjustments. All positions are illustrative.
- The [Gaceta Dental award announcement](https://gacetadental.com/2025/09/mas-de-300-profesionales-celebraron-excelencia-odontologica-28-premios-gaceta-dental/) confirms Novik won Best Technological Advancement in 2025. The [Advanced Dentistry Awards](https://www.dentalshowbcn.com/awards/) list Novik as a finalist for Best Digital Innovation in the same year.

## Release

The existing main branch integration builds the site on Vercel. Only dist is served. Keep the primary domain and the www redirect independent from the application build. For an emergency rollback use the previous verified production deployment in the Vercel project. Revert the corresponding Git commit without rewriting history.

## Registration countries

PerioVox is the sole source for the globe, total, list and international FAQ. The 18 December 2026 fallback in src/reach-snapshot.json contains 38 unique country codes from its aggregate feed. The same snapshot supplies HTML, JSON-LD and llms.txt at build time. Refresh the snapshot and regenerate llms.txt when updating the baseline.

While visible, the site checks the same-origin PerioVox proxy on load, on return and every minute. The source caches its public data for up to five minutes. It includes accounts awaiting email confirmation. Each valid response replaces the previous country list, including removals. The browser ignores duplicate codes and retains the latest valid data on failure. No other application is queried.

Run npm run build followed by node scripts/check-reach.mjs with Chrome installed to test the footer and simulated updates offline. The script intercepts external requests. Run npm test for full coverage.

## Project profiles

The five corporate profiles live under /projects/{id}/ and /es/proyectos/{id}/.
Update src/profiles.ts for the bilingual project questions and src/content.ts for
the shared names, status, destinations and calls to action. src/Project.tsx
renders static HTML without scripts or tracking. The homepages retain the
existing analytics and consent flow. Only genuine publication dates belong in
the byline. Run npm run build followed by node scripts/check-projects.mjs
(and --webkit) to check links, translations, layout and structured answers.
