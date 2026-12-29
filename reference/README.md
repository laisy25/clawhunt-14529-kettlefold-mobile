# Kettlefold reference implementation

This is the runnable reference solution for the Kettlefold mobile UI
replication exercise. It is **evaluator / maintainer material**; do not give
this directory to a solver before they attempt the task.

The app is a React 18 + TypeScript + Vite single-page flow with three hash
routes and a wall-clock brew timer. It reads the same recipe data, icons and
illustrations shipped in `../task/`.

## Requirements

- Node.js ≥ 20 (tested on 24.14.0)
- npm (tested on 11.9.0)
- Chromium installed for Playwright (`npx playwright install chromium` if the
  browser is not already in the local Playwright cache)

## Commands

```bash
npm ci                 # install the locked dependency tree
npm run dev            # Vite dev server at http://127.0.0.1:43194
npm run build          # tsc --noEmit + production build to dist/
npm run preview        # preview the build at http://127.0.0.1:43195
npm run test:e2e       # build, then 35 Playwright checks
npm run verify         # input checks + e2e + visual regression + initial load
npm run capture:reference   # rebuild and rewrite ../task/images baselines
npm run measure:initial     # first-load measurement (run after build)
```

`npm run verify` is the one-command acceptance rehearsal. It is also invoked
from the repository root as `cd reference && npm ci && npm run verify`.

## Routes and states

| Route | State |
| --- | --- |
| `#/` | Home: featured pour + shelf filters + 4 recipes |
| `#/recipe/:id` | Recipe detail: notes, 6 stats, 4-step brew table, favorite |
| `#/brew/:id` | Brew timer: idle → running → complete |

The five reference screenshots in `../task/images` are:

- `home-390x844.png`
- `recipe-aster-vale-390x844.png`
- `brew-idle-390x844.png`
- `brew-running-390x844.png` (72 seconds after Start)
- `brew-complete-390x844.png`

All five are 390 × 844 CSS pixels at device scale factor 1.

## Architecture

```text
src/
  main.tsx        # mounts the app and imports the two self-hosted fonts
  App.tsx         # hash router, three screens, favorites, timer state machine
  data.ts         # typed recipes, time formatting, recipe lookup
  storage.ts      # localStorage favorites (the only persisted state)
  icons.tsx       # inlines the 18 SVG inputs from assets/icons
  art.tsx         # inlines cup.svg, bag.svg, topo.svg
  styles.css      # tokens, layout, type, light/dark surfaces, reduced motion
  assets/         # byte-identical copies of the task SVGs
  data/           # byte-identical copy of task/data/recipes.json
```

- **No routing library.** A `hashchange` listener parses `#/`, `#/recipe/:id`
  and `#/brew/:id`; unknown routes fall back to home.
- **No UI library or CSS framework.** All components and styles are authored
  here. The only runtime dependencies are React and the two OFL variable fonts.
- **Timer semantics.** `Start` records a deadline with `Date.now()`. A 250ms
  interval recomputes `ceil((deadline - now) / 1000)`, so the display is driven
  by the wall clock rather than by accumulated tick counts. `Pause` settles the
  remaining time before stopping. Steps are derived from the data's
  `startSeconds`. Completion is `remaining === 0`.
- **No external requests.** Fonts are bundled by `@fontsource-variable/*`; SVG
  sources are inlined at build time; there is no fetch, image CDN, analytics or
  font CDN.
- **Accessibility.** Icon-only controls have explicit labels; filters toggle
  `aria-pressed`; the timer exposes `role="progressbar"` and an off-screen
  `role="status"` live region that changes on step/pause/completion; the
  current step carries `aria-current="step"`; focus rings are 2px and adapt to
  the light/dark surface. Axe-core is run on home, detail, idle/running and
  complete states.
- **Deterministic visuals.** The five reference images are captured with
  Chromium 151.0.7922.34, Playwright 1.62.0, DPR 1, `en-US`, `UTC`,
  `prefers-reduced-motion: reduce`, 390 × 844. `scripts/visual-check.mjs`
  re-captures the states and compares with pixelmatch (`threshold: 0.1`,
  max diff ratio 0.5%). The same script fails on a console error, a failed
  request or an off-origin request.

## Test inventory (35 checks)

| File | Checks | Focus |
| --- | ---: | --- |
| `tests/home.spec.ts` | 4 | Featured card, data, filter counts, navigation |
| `tests/recipe.spec.ts` | 6 | Data binding, favorites, back/start links, unknown routes |
| `tests/timer.spec.ts` | 9 | Idle, wall clock, pause, steps, reset, completion, Done, re-entry |
| `tests/keyboard.spec.ts` | 2 | Space/Enter on filters and timer; visible focus ring |
| `tests/layout.spec.ts` | 4 | 390×844 fit, 320/430 overflow, desktop centering |
| `tests/tokens.spec.ts` | 3 | Computed colors, type and key geometry |
| `tests/a11y.spec.ts` | 4 | Axe on home, detail (+favorited), idle/running, complete |
| `tests/runtime.spec.ts` | 3 | Local fonts, no external requests, titles, zero errors |

## Visual regression

```bash
npm run verify
# or only the image check after a build:
node scripts/visual-check.mjs
```

Artifacts are written to `artifacts/`:

- `visual-report.json` — environment, per-image diff ratio and pass/fail
- `e2e-report.json` — Playwright JSON report
- `input-check.json` — static integrity checks (root script)
- `initial-load.json` — first-load transfer and category budgets
- `screenshots/` — captured copies
- `visual-diffs/` — pixel diff images

The reference result is 5/5 images with 0/329,160 differing pixels
(0.0000%) at tolerance 0.5%.

## Known limits

- Chromium only; Firefox/Safari are not tested. A real phone and a real screen
  reader were not tested.
- The visual baseline is environment-sensitive (Windows 11 font rasterisation
  and the pinned Chromium). Other environments should use the structural
  assertions in the rubric and side-by-side screenshots.
- The fake status bar, home indicator and control icons are decorative; they
  do not read device state.
- No timer persistence across pages/navigation; only favorites are stored.
- The `→` glyph in the hero meta line is not present in the bundled Latin
  subsets of the two fonts, so it resolves through the system fallback. This
  can vary slightly by OS; all other glyphs are covered by the bundled fonts.

## Source and license

The reference implementation is original code, MIT-licensed (root
`LICENSE`). See root `PROVENANCE.md` for the AI-generation disclosure and the
scope of the training/evaluation permission, and `THIRD_PARTY_NOTICES.md` for
third-party licenses.
