// Measures the first-load transfer on the home route with a cold browser context.
// Run after `npm run build`: `node scripts/measure-initial.mjs`.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { preview } from 'vite';

const here = dirname(fileURLToPath(import.meta.url));
const referenceRoot = resolve(here, '..');
const projectRoot = resolve(referenceRoot, '..');
const reportPath = resolve(referenceRoot, 'artifacts', 'initial-load.json');
const PORT = 43197;
const BASE = `http://127.0.0.1:${PORT}`;

const server = await preview({
  root: referenceRoot,
  logLevel: 'silent',
  preview: { host: '127.0.0.1', port: PORT, strictPort: true }
});

let browser;
let report;
try {
  browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    locale: 'en-US',
    timezoneId: 'UTC',
    colorScheme: 'light',
    reducedMotion: 'reduce'
  });
  const page = await context.newPage();
  const responses = [];
  page.on('response', async (response) => {
    try {
      const body = await response.body();
      const headers = await response.allHeaders();
      responses.push({
        url: response.url(),
        path: response.url().startsWith(BASE) ? relative(referenceRoot, resolve(referenceRoot, new URL(response.url()).pathname.slice(1))) : response.url(),
        status: response.status(),
        contentType: headers['content-type'] ?? '',
        encodedBodySize: body.length
      });
    } catch {
      // Redirects and aborted responses are not part of the first-load budget.
    }
  });

  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(200);

  const performance = await page.evaluate(() => {
    const navigation = performance.getEntriesByType('navigation')[0];
    const resources = performance.getEntriesByType('resource').map((entry) => ({
      name: entry.name,
      initiatorType: entry.initiatorType,
      transferSize: entry.transferSize,
      encodedBodySize: entry.encodedBodySize,
      decodedBodySize: entry.decodedBodySize
    }));
    return {
      navigation: navigation
        ? {
            transferSize: navigation.transferSize,
            encodedBodySize: navigation.encodedBodySize,
            decodedBodySize: navigation.decodedBodySize
          }
        : null,
      resources
    };
  });

  const normalize = (name) => {
    const path = new URL(name).pathname;
    return path.startsWith('/') ? path.slice(1) : path;
  };
  const sums = (entries) =>
    entries.reduce(
      (total, entry) => ({
        transferSize: total.transferSize + (entry.transferSize ?? 0),
        encodedBodySize: total.encodedBodySize + (entry.encodedBodySize ?? 0)
      }),
      { transferSize: 0, encodedBodySize: 0 }
    );

  const js = performance.resources.filter((resource) =>
    normalize(resource.name).endsWith('.js')
  );
  const css = performance.resources.filter((resource) =>
    normalize(resource.name).endsWith('.css')
  );
  const fonts = performance.resources.filter((resource) =>
    normalize(resource.name).endsWith('.woff2')
  );
  const total = sums([
    ...(performance.navigation ? [performance.navigation] : []),
    ...performance.resources
  ]);

  report = {
    generatedAt: new Date().toISOString(),
    route: '/',
    environment: {
      browser: browser.version(),
      platform: `${process.platform} ${process.arch}`,
      node: process.version,
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 1,
      locale: 'en-US',
      timezone: 'UTC',
      reducedMotion: 'reduce',
      coldContext: true
    },
    navigation: performance.navigation,
    resources: performance.resources.map((resource) => ({
      ...resource,
      name: normalize(resource.name)
    })),
    requests: responses.map((response) => ({
      path: response.path,
      status: response.status,
      contentType: response.contentType,
      encodedBodySize: response.encodedBodySize
    })),
    totals: total,
    categories: {
      js: { count: js.length, ...sums(js) },
      css: { count: css.length, ...sums(css) },
      fonts: { count: fonts.length, ...sums(fonts) }
    },
    budgets: {
      totalTransferBytes: 300 * 1024,
      jsGzipBytes: 150 * 1024,
      cssGzipBytes: 30 * 1024,
      loadedFontsBytes: 150 * 1024
    },
    passed:
      total.transferSize <= 300 * 1024 &&
      sums(js).encodedBodySize <= 150 * 1024 &&
      sums(css).encodedBodySize <= 30 * 1024 &&
      sums(fonts).encodedBodySize <= 150 * 1024
  };
  await context.close();
} finally {
  if (browser) await browser.close();
  await server.close();
}

mkdirSync(dirname(reportPath), { recursive: true });
writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
console.log(
  `initial transfer: ${report.totals.transferSize} B; js ${report.categories.js.count} file(s) ${report.categories.js.encodedBodySize} B; css ${report.categories.css.count} file(s) ${report.categories.css.encodedBodySize} B; loaded fonts ${report.categories.fonts.count} file(s) ${report.categories.fonts.encodedBodySize} B`
);
console.log(`report: ${relative(projectRoot, reportPath)}`);
if (!report.passed) process.exitCode = 1;
