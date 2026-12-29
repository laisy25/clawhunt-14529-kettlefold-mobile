import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

async function expectNoViolations(page: Page) {
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
}

test('home has no axe-core violations', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await expectNoViolations(page);
});

test('recipe detail has no axe-core violations and favorite is named', async ({
  page
}) => {
  await page.goto('/#/recipe/aster-vale');
  await page.evaluate(() => document.fonts.ready);
  await expectNoViolations(page);
  await page.getByTestId('favorite-toggle').click();
  await expect(page.getByTestId('favorite-toggle')).toHaveAttribute(
    'aria-label',
    'Remove from favorites'
  );
  await expectNoViolations(page);
});

test('idle and running timer have no axe-core violations', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-12-29T09:41:00Z') });
  await page.goto('/#/brew/aster-vale');
  await page.evaluate(() => document.fonts.ready);
  await expectNoViolations(page);

  await page.getByTestId('timer-primary').click();
  await page.clock.fastForward(72_050);
  await expect(page.getByTestId('timer-step-title')).toHaveText('Pour 1');
  await expectNoViolations(page);
});

test('complete timer has no axe-core violations', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-12-29T09:41:00Z') });
  await page.goto('/#/brew/aster-vale');
  await page.evaluate(() => document.fonts.ready);
  await page.getByTestId('timer-primary').click();
  await page.clock.fastForward(210_100);
  await expect(page.getByTestId('timer-step-title')).toHaveText(
    'Ready to serve'
  );
  await expectNoViolations(page);
});
