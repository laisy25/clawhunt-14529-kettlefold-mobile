import { expect, test, type Page } from '@playwright/test';

interface Metrics {
  clientHeight: number;
  clientWidth: number;
  scrollHeight: number;
  scrollWidth: number;
  documentScrollWidth: number;
}

async function readMetrics(page: Page): Promise<Metrics> {
  return page.evaluate(() => {
    const app = document.querySelector<HTMLElement>('[data-testid="app"]');
    if (!app) throw new Error('app element is missing');
    return {
      clientHeight: app.clientHeight,
      clientWidth: app.clientWidth,
      scrollHeight: app.scrollHeight,
      scrollWidth: app.scrollWidth,
      documentScrollWidth: document.documentElement.scrollWidth
    };
  });
}

test('the three static reference screens fit 390x844 without scrolling', async ({
  page
}) => {
  for (const route of ['/', '/#/recipe/aster-vale', '/#/brew/aster-vale']) {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.getByTestId('app')).toBeVisible();
    const metrics = await readMetrics(page);
    expect(metrics.clientWidth).toBe(390);
    expect(metrics.clientHeight).toBe(844);
    expect(metrics.scrollWidth).toBeLessThanOrEqual(390);
    expect(metrics.scrollHeight).toBeLessThanOrEqual(844);
    expect(metrics.documentScrollWidth).toBeLessThanOrEqual(390);
  }
});

test('the running and complete timer states fit 390x844 without scrolling', async ({
  page
}) => {
  await page.clock.install({ time: new Date('2026-12-29T09:41:00Z') });
  await page.goto('/#/brew/aster-vale');
  await page.getByTestId('timer-primary').click();
  await page.clock.fastForward(72_050);
  await expect(page.getByTestId('timer-step-title')).toHaveText('Pour 1');
  let metrics = await readMetrics(page);
  expect(metrics.scrollWidth).toBeLessThanOrEqual(390);
  expect(metrics.scrollHeight).toBeLessThanOrEqual(844);

  await page.clock.fastForward(138_050);
  await expect(page.getByTestId('timer-step-title')).toHaveText(
    'Ready to serve'
  );
  metrics = await readMetrics(page);
  expect(metrics.scrollWidth).toBeLessThanOrEqual(390);
  expect(metrics.scrollHeight).toBeLessThanOrEqual(844);
  expect(metrics.documentScrollWidth).toBeLessThanOrEqual(390);
});

test('narrow and wide phones never scroll horizontally', async ({ page }) => {
  for (const viewport of [
    { width: 430, height: 932 },
    { width: 320, height: 568 }
  ]) {
    await page.setViewportSize(viewport);
    for (const route of ['/', '/#/recipe/aster-vale', '/#/brew/aster-vale']) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      const metrics = await readMetrics(page);
      expect(metrics.scrollWidth).toBeLessThanOrEqual(viewport.width);
      expect(metrics.documentScrollWidth).toBeLessThanOrEqual(viewport.width);
    }
  }
});

test('wide desktop viewports center the 430px mobile shell', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const box = await page.getByTestId('app').boundingBox();
  expect(box).not.toBeNull();
  expect(box?.width).toBe(430);
  expect(box?.x).toBe(505);
  expect(box?.height).toBe(900);
});
