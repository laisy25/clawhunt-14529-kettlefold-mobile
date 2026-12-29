import { expect, test } from '@playwright/test';

test('serves both variable fonts locally and makes no external requests', async ({
  page
}) => {
  const requests: string[] = [];
  const failures: string[] = [];
  page.on('request', (request) => requests.push(request.url()));
  page.on('requestfailed', (request) => {
    failures.push(`${request.url()} ${request.failure()?.errorText ?? ''}`);
  });

  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const fonts = await page.evaluate(() => ({
    status: document.fonts.status,
    families: [...document.fonts]
      .filter((face) => face.status === 'loaded')
      .map((face) => face.family.replaceAll('"', ''))
  }));
  expect(fonts.status).toBe('loaded');
  expect(fonts.families).toContain('Inter Variable');
  expect(fonts.families).toContain('Fraunces Variable');

  const origin = new URL(page.url()).origin;
  const external = requests.filter((url) => {
    try {
      const parsed = new URL(url);
      return !['data:', 'blob:'].includes(parsed.protocol) && parsed.origin !== origin;
    } catch {
      return true;
    }
  });
  expect(external).toEqual([]);
  expect(failures).toEqual([]);
});

test('updates the document title for home, recipe and timer routes', async ({
  page
}) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Kettlefold — Slow coffee, measured.');
  await page.getByTestId('featured-card').click();
  await expect(page).toHaveTitle('Aster Vale — Kettlefold');
  await page.getByTestId('start-brew').click();
  await expect(page).toHaveTitle('Brewing Aster Vale — Kettlefold');
});

test('has no console errors, page errors or failed requests across the flow', async ({
  page
}) => {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  const failures: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));
  page.on('requestfailed', (request) => {
    failures.push(`${request.url()} ${request.failure()?.errorText ?? ''}`);
  });

  await page.goto('/');
  await page.getByTestId('recipe-row-bellwether').click();
  await page.getByTestId('favorite-toggle').click();
  await page.getByTestId('start-brew').click();
  await page.getByTestId('timer-primary').click();
  await page.getByTestId('back-recipe').click();
  await page.getByTestId('back-home').click();

  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
  expect(failures).toEqual([]);
});
