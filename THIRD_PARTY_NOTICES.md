# Third-Party Notices

The Kettlefold task package is an original synthetic exercise. It does not
include any third-party UI kit, CSS framework, icon library, template, stock
photo, or real customer material. The only third-party material is the open
source software and fonts installed through npm.

## Direct dependencies

| Package | Version | License | How it is used |
| --- | --- | --- | --- |
| `react` | 18.3.1 | MIT | Runtime UI library (bundled in the production build) |
| `react-dom` | 18.3.1 | MIT | Runtime renderer (bundled) |
| `@fontsource-variable/inter` | 5.3.2 | OFL-1.1 | Self-hosted Inter Variable woff2 files |
| `@fontsource-variable/fraunces` | 5.3.2 | OFL-1.1 | Self-hosted Fraunces Variable woff2 files |
| `@axe-core/playwright` | 4.14.1 | MPL-2.0 | Accessibility scanning in tests only (not bundled) |
| `@playwright/test` | 1.62.0 | Apache-2.0 | Browser automation and screenshot tests (not bundled) |
| `@types/react` | 18.3.33 | MIT | TypeScript types (not bundled) |
| `@types/react-dom` | 18.3.7 | MIT | TypeScript types (not bundled) |
| `@vitejs/plugin-react` | 4.7.0 | MIT | Vite build tooling (not bundled) |
| `pixelmatch` | 7.2.0 | ISC | Visual regression in tests only (not bundled) |
| `pngjs` | 7.0.0 | MIT | PNG reading in tests and scripts only (not bundled) |
| `typescript` | 5.9.3 | Apache-2.0 | Type checking and compilation (not bundled) |
| `vite` | 6.4.6 | MIT | Dev server and production build (not bundled as a library) |

The transitive dependency tree is pinned in `reference/package-lock.json` and
is installed by `npm ci`; those packages retain their own licenses. The full
license texts for the fonts and React that are redistributed with this package
are in `task/licenses/`:

- [Inter OFL 1.1](task/licenses/Inter-OFL-1.1.txt) — Inter Project Authors,
  https://github.com/rsms/inter
- [Fraunces OFL 1.1](task/licenses/Fraunces-OFL-1.1.txt) — Fraunces Project
  Authors, https://github.com/undercasetype/Fraunces
- [React MIT](task/licenses/React-MIT.txt) — Meta Platforms, Inc. and affiliates

The remaining build/test tools are not copied into the shipped source or
runtime bundle. Their licenses are available from their respective npm
packages:

- Vite: MIT, https://github.com/vitejs/vite
- TypeScript: Apache-2.0, https://github.com/microsoft/TypeScript
- Playwright: Apache-2.0, https://github.com/microsoft/playwright
- axe-core / @axe-core/playwright: MPL-2.0, https://github.com/dequelabs/axe-core
- pixelmatch: ISC, https://github.com/mapbox/pixelmatch
- pngjs: MIT, https://github.com/lukeapage/pngjs

## Project-authored assets

The 18 SVG icons, 3 SVG illustrations, 5 reference screenshots, all JSON/recipe
data, the brief, specification, rubric, and the reference application are
authored for this package. They are licensed as described in
[PROVENANCE.md](PROVENANCE.md) and [LICENSE](LICENSE).

No external image, font, icon, code, or dataset URL is requested at runtime.
The production build contains only the bundled React runtime, local CSS/JS,
and the Latin subsets of Inter Variable and Fraunces Variable.
