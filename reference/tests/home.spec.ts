import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('screen-home')).toBeVisible();
});

test('renders the brand, featured pour and four shelf recipes', async ({ page }) => {
  await expect(page.getByText('Kettlefold', { exact: true })).toBeVisible();
  await expect(
    page.getByRole('heading', { level: 1, name: 'What are we brewing?' })
  ).toBeVisible();
  await expect(page.getByTestId('featured-card')).toHaveAttribute(
    'href',
    '#/recipe/aster-vale'
  );
  await expect(page.locator('[data-testid^="recipe-row-"]')).toHaveCount(4);
  await expect(page.getByTestId('shelf-count')).toHaveText('4 recipes');
  for (const id of [
    'aster-vale',
    'bellwether',
    'ochre-line',
    'night-orchard'
  ]) {
    await expect(page.getByTestId(`recipe-row-${id}`)).toBeVisible();
  }
});

test('filters the shelf by roast with exact counts', async ({ page }) => {
  await expect(page.getByTestId('filter-all')).toHaveAttribute(
    'aria-pressed',
    'true'
  );
  await expect(page.getByTestId('filter-light')).toHaveAttribute(
    'aria-pressed',
    'false'
  );

  await page.getByTestId('filter-light').click();
  await expect(page.getByTestId('filter-light')).toHaveAttribute(
    'aria-pressed',
    'true'
  );
  await expect(page.locator('[data-testid^="recipe-row-"]')).toHaveCount(1);
  await expect(page.getByTestId('recipe-row-aster-vale')).toBeVisible();
  await expect(page.getByTestId('shelf-count')).toHaveText('1 recipe');

  await page.getByTestId('filter-medium').click();
  await expect(page.locator('[data-testid^="recipe-row-"]')).toHaveCount(2);
  await expect(page.getByTestId('shelf-count')).toHaveText('2 recipes');
  await expect(page.getByTestId('recipe-row-bellwether')).toBeVisible();
  await expect(page.getByTestId('recipe-row-ochre-line')).toBeVisible();

  await page.getByTestId('filter-dark').click();
  await expect(page.locator('[data-testid^="recipe-row-"]')).toHaveCount(1);
  await expect(page.getByTestId('recipe-row-night-orchard')).toBeVisible();
  await expect(page.getByTestId('shelf-count')).toHaveText('1 recipe');

  await page.getByTestId('filter-all').click();
  await expect(page.locator('[data-testid^="recipe-row-"]')).toHaveCount(4);
  await expect(page.getByTestId('shelf-count')).toHaveText('4 recipes');
  await expect(page.getByTestId('featured-card')).toBeVisible();
});

test('the featured card and shelf rows open their recipe', async ({ page }) => {
  await page.getByTestId('featured-card').click();
  await expect(page).toHaveURL(/#\/recipe\/aster-vale$/);
  await expect(
    page.getByRole('heading', { level: 1, name: 'Aster Vale' })
  ).toBeVisible();
  await page.getByTestId('back-home').click();
  await expect(page.getByTestId('screen-home')).toBeVisible();

  await page.getByTestId('recipe-row-bellwether').click();
  await expect(page).toHaveURL(/#\/recipe\/bellwether$/);
  await expect(
    page.getByRole('heading', { level: 1, name: 'Bellwether' })
  ).toBeVisible();
});

test('the hero stays on the featured recipe when the shelf is filtered', async ({
  page
}) => {
  await page.getByTestId('filter-dark').click();
  await expect(page.getByTestId('shelf-count')).toHaveText('1 recipe');
  await expect(page.getByTestId('featured-card')).toHaveAttribute(
    'href',
    '#/recipe/aster-vale'
  );
  await page.getByTestId('featured-card').click();
  await expect(page).toHaveURL(/#\/recipe\/aster-vale$/);
});
