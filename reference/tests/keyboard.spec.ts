import { expect, test } from '@playwright/test';

test('filters and timer controls work from the keyboard', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('filter-light').focus();
  await page.keyboard.press('Space');
  await expect(page.getByTestId('filter-light')).toHaveAttribute(
    'aria-pressed',
    'true'
  );
  await expect(page.getByTestId('shelf-count')).toHaveText('1 recipe');

  await page.getByTestId('filter-all').focus();
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('filter-all')).toHaveAttribute(
    'aria-pressed',
    'true'
  );
  await expect(page.getByTestId('shelf-count')).toHaveText('4 recipes');

  await page.clock.install({ time: new Date('2026-12-29T09:41:00Z') });
  await page.goto('/#/brew/aster-vale');
  await page.getByTestId('timer-primary').focus();
  await page.keyboard.press('Space');
  await expect(page.getByTestId('timer-primary')).toHaveAttribute(
    'aria-label',
    'Pause timer'
  );
  await page.clock.fastForward(5_050);
  await expect(page.getByTestId('timer-time')).toHaveText('03:25');

  await page.getByTestId('timer-primary').focus();
  await page.keyboard.press('Space');
  await expect(page.getByTestId('timer-primary')).toHaveAttribute(
    'aria-label',
    'Start timer'
  );
  await page.clock.fastForward(10_000);
  await expect(page.getByTestId('timer-time')).toHaveText('03:25');
});

test('keyboard focus is visible on an interactive control', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const focused = await page.evaluate(() => {
    const element = document.activeElement as HTMLElement | null;
    if (!element) return null;
    const style = getComputedStyle(element);
    return {
      tag: element.tagName,
      outlineStyle: style.outlineStyle,
      outlineWidth: style.outlineWidth
    };
  });
  expect(focused).not.toBeNull();
  expect(focused?.tag).toBe('A');
  expect(focused?.outlineStyle).toBe('solid');
  expect(focused?.outlineWidth).toBe('2px');
});
