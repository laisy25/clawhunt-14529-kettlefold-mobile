import { expect, test } from '@playwright/test';

test('renders the complete Aster Vale recipe', async ({ page }) => {
  await page.goto('/#/recipe/aster-vale');
  await expect(page.getByTestId('screen-recipe')).toBeVisible();
  await expect(
    page.getByRole('heading', { level: 1, name: 'Aster Vale' })
  ).toBeVisible();
  await expect(page.getByText('Aster Vale, Ethiopia · 1,950 m')).toBeVisible();
  await expect(page.getByText('White peach', { exact: true })).toBeVisible();
  await expect(page.getByText('Jasmine', { exact: true })).toBeVisible();
  await expect(page.getByText('Honey', { exact: true })).toBeVisible();
  await expect(page.getByText('1:16.7')).toBeVisible();
  await expect(page.getByText('Medium-fine')).toBeVisible();
  await expect(page.getByRole('list', { name: 'Brew steps' }).locator('li')).toHaveCount(4);
  await expect(page.getByTestId('start-brew')).toBeVisible();
  await expect(page.getByTestId('start-brew')).toHaveText('Start brew');
});

test('renders data from a non-featured recipe rather than hard-coded copy', async ({
  page
}) => {
  await page.goto('/#/recipe/night-orchard');
  await expect(
    page.getByRole('heading', { level: 1, name: 'Night Orchard' })
  ).toBeVisible();
  await expect(page.getByText('Lake Toba, Sumatra · 1,400 m')).toBeVisible();
  await expect(page.getByText('Dark cocoa', { exact: true })).toBeVisible();
  await expect(page.getByText('Cedar', { exact: true })).toBeVisible();
  await expect(page.getByText('1:15.6')).toBeVisible();
  await expect(
    page.locator('.stat', { hasText: 'Time' }).locator('.stat__value')
  ).toHaveText('03:45');
  await expect(page.getByText('Wet-hulled', { exact: false })).toBeVisible();
});

test('favorites toggle, persist across reload and are stored per recipe', async ({
  page
}) => {
  await page.goto('/#/recipe/aster-vale');
  const toggle = page.getByTestId('favorite-toggle');
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await expect(toggle).toHaveAttribute('aria-label', 'Add to favorites');

  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(toggle).toHaveAttribute('aria-label', 'Remove from favorites');
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem('kettlefold:favorites')))
    .toBe('["aster-vale"]');

  await page.reload();
  await expect(page.getByTestId('favorite-toggle')).toHaveAttribute(
    'aria-pressed',
    'true'
  );

  await page.getByTestId('favorite-toggle').click();
  await expect(page.getByTestId('favorite-toggle')).toHaveAttribute(
    'aria-pressed',
    'false'
  );
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem('kettlefold:favorites')))
    .toBe('[]');

  await page.goto('/#/recipe/bellwether');
  await expect(page.getByTestId('favorite-toggle')).toHaveAttribute(
    'aria-pressed',
    'false'
  );
});

test('back and start-brew links follow the route contract', async ({ page }) => {
  await page.goto('/#/recipe/aster-vale');
  await page.getByTestId('start-brew').click();
  await expect(page).toHaveURL(/#\/brew\/aster-vale$/);
  await expect(page.getByTestId('screen-brew')).toBeVisible();

  await page.getByTestId('back-recipe').click();
  await expect(page).toHaveURL(/#\/recipe\/aster-vale$/);
  await page.getByTestId('back-home').click();
  await expect(page.getByTestId('screen-home')).toBeVisible();
});

test('unknown recipe and brew routes fall back to home', async ({ page }) => {
  await page.goto('/#/recipe/does-not-exist');
  await expect(page.getByTestId('screen-home')).toBeVisible();
  await page.goto('/#/brew/does-not-exist');
  await expect(page.getByTestId('screen-home')).toBeVisible();
});

test('tasting notes and steps are exact for every recipe', async ({ page }) => {
  const expectations = [
    { id: 'aster-vale', notes: 3, steps: 4, total: '03:30' },
    { id: 'bellwether', notes: 3, steps: 4, total: '03:15' },
    { id: 'ochre-line', notes: 3, steps: 4, total: '03:20' },
    { id: 'night-orchard', notes: 3, steps: 4, total: '03:45' }
  ] as const;
  for (const expectation of expectations) {
    await page.goto(`/#/recipe/${expectation.id}`);
    await expect(
      page.getByRole('list', { name: 'Brew steps' }).locator('li')
    ).toHaveCount(expectation.steps);
    await expect(
      page.getByRole('list', { name: 'Tasting notes' }).locator('li')
    ).toHaveCount(expectation.notes);
    await expect(
      page.locator('.stat', { hasText: 'Time' }).locator('.stat__value')
    ).toHaveText(expectation.total);
  }
});
