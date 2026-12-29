// Captures the five reference screens and compares them with task/images.
// Run `npm run build` first; the npm scripts do that for you.
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync
} from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { preview } from 'vite';
import pixelmatch from 'pixelmatch';
import pngjs from 'pngjs';

const { PNG } = pngjs;
const here = dirname(fileURLToPath(import.meta.url));
const referenceRoot = resolve(here, '..');
const projectRoot = resolve(referenceRoot, '..');
const baselineDir = resolve(projectRoot, 'task', 'images');
const captureDir = resolve(referenceRoot, 'artifacts', 'screenshots');
const diffDir = resolve(referenceRoot, 'artifacts', 'visual-diffs');
const reportPath = resolve(referenceRoot, 'artifacts', 'visual-report.json');
const writeBaseline = process.argv.includes('--write-baseline');
const PORT = 43196;
const BASE = `http://127.0.0.1:${PORT}`;
const MAX_DIFF_RATIO = 0.005;
const VIEWPORT = { width: 390, height: 844 };

if (!existsSync(resolve(referenceRoot, 'dist', 'index.html'))) {
  console.error('dist/index.html is missing. Run `npm run build` before the visual check.');
  process.exit(1);
}

const captures = [
  {
    name: 'home-390x844.png',
    route: '#/',
    screen: 'screen-home'
  },
  {
    name: 'recipe-aster-vale-390x844.png',
    route: '#/recipe/aster-vale',
    screen: 'screen-recipe'
  },
  {
    name: 'brew-idle-390x844.png',
    route: '#/brew/aster-vale',
    screen: 'screen-brew'
  },
  {
    name: 'brew-running-390x844.png',
    route: '#/brew/aster-vale',
    screen: 'screen-brew',
    clock: true,
    click: 'timer-primary',
    advanceMs: 72050
  },
  {
    name: 'brew-complete-390x844.png',
    route: '#/brew/aster-vale',
    screen: 'screen-brew',
    clock: true,
    click: 'timer-primary',
    advanceMs: 210050
  }
];

mkdirSync(captureDir, { recursive: true });
mkdirSync(diffDir, { recursive: true });
if (writeBaseline) mkdirSync(baselineDir, { recursive: true });

const server = await preview({
  root: referenceRoot,
  logLevel: 'silent',
  preview: { host: '127.0.0.1', port: PORT, strictPort: true }
});

let browser;
let browserVersion = null;
let failed = false;
const records = [];

try {
  browser = await chromium.launch();
  browserVersion = browser.version();

  for (const capture of captures) {
    const context = await browser.newContext({
      viewport: VIEWPORT,
      deviceScaleFactor: 1,
      colorScheme: 'light',
      locale: 'en-US',
      timezoneId: 'UTC',
      reducedMotion: 'reduce',
      acceptDownloads: false
    });
    const page = await context.newPage();
    const requests = [];
    const consoleErrors = [];
    page.on('request', (request) => requests.push(request.url()));
    page.on('console', (message) => {
      if (message.type() === 'error') consoleErrors.push(message.text());
    });

    await page.goto(`${BASE}/${capture.route}`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.getByTestId(capture.screen).waitFor();
    await page.mouse.move(3, 3);

    if (capture.clock) {
      await page.clock.install({ time: new Date('2026-12-29T09:41:00Z') });
      await page.getByTestId(capture.click).click();
      await page.clock.fastForward(capture.advanceMs);
    }

    const outPath = resolve(captureDir, capture.name);
    await page.screenshot({
      path: outPath,
      fullPage: false,
      animations: 'disabled',
      caret: 'hide'
    });

    const basePath = resolve(baselineDir, capture.name);
    const record = {
      name: capture.name,
      state: capture.clock
        ? capture.advanceMs > 200000
          ? 'brew-complete'
          : 'brew-running'
        : undefined,
      width: VIEWPORT.width,
      height: VIEWPORT.height,
      baseline: relative(projectRoot, basePath),
      capture: relative(projectRoot, outPath),
      requests: requests.length,
      externalRequests: requests.filter((url) => !url.startsWith(BASE)),
      consoleErrors
    };
    await context.close();

    if (writeBaseline) {
      copyFileSync(outPath, basePath);
      record.status = 'baseline-written';
      records.push(record);
      console.log(`baseline ${capture.name}`);
      continue;
    }

    if (!existsSync(basePath)) {
      record.status = 'missing-baseline';
      record.pass = false;
      failed = true;
      records.push(record);
      console.error(`missing baseline ${capture.name}`);
      continue;
    }

    const actual = PNG.sync.read(readFileSync(outPath));
    const expected = PNG.sync.read(readFileSync(basePath));
    if (actual.width !== expected.width || actual.height !== expected.height) {
      record.status = 'dimension-mismatch';
      record.actual = { width: actual.width, height: actual.height };
      record.expected = { width: expected.width, height: expected.height };
      record.pass = false;
      failed = true;
      records.push(record);
      console.error(`dimension mismatch ${capture.name}`);
      continue;
    }

    const diff = new PNG({ width: expected.width, height: expected.height });
    const mismatchPixels = pixelmatch(
      expected.data,
      actual.data,
      diff.data,
      expected.width,
      expected.height,
      { threshold: 0.1, includeAA: false }
    );
    const totalPixels = expected.width * expected.height;
    const ratio = mismatchPixels / totalPixels;
    const pass =
      ratio <= MAX_DIFF_RATIO &&
      record.externalRequests.length === 0 &&
      consoleErrors.length === 0;
    if (!pass) failed = true;
    const diffPath = resolve(diffDir, capture.name);
    writeFileSync(diffPath, PNG.sync.write(diff));
    Object.assign(record, {
      status: pass ? 'pass' : 'diff',
      mismatchPixels,
      totalPixels,
      ratio: Number(ratio.toFixed(6)),
      allowedRatio: MAX_DIFF_RATIO,
      pass,
      diff: relative(projectRoot, diffPath)
    });
    records.push(record);
    console.log(
      `${pass ? 'pass' : 'FAIL'} ${capture.name}: ${mismatchPixels}/${totalPixels} px (${(ratio * 100).toFixed(4)}%)`
    );
  }
} finally {
  if (browser) await browser.close();
  await server.close();
}

const report = {
  generatedAt: new Date().toISOString(),
  mode: writeBaseline ? 'write-baseline' : 'compare',
  environment: {
    browser: browserVersion,
    platform: `${process.platform} ${process.arch}`,
    node: process.version,
    deviceScaleFactor: 1,
    viewport: VIEWPORT,
    locale: 'en-US',
    timezone: 'UTC',
    reducedMotion: 'reduce',
    colorScheme: 'light'
  },
  tolerance: { pixelmatchThreshold: 0.1, maxDiffRatio: MAX_DIFF_RATIO },
  passed: !failed,
  images: records
};
writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
console.log(`\nreport: ${relative(projectRoot, reportPath)}`);
if (failed) process.exitCode = 1;
