import { expect, test } from '@playwright/test';

test('home uses the light token set and the reference geometry', async ({
  page
}) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const values = await page.evaluate(() => {
    const element = (selector: string) =>
      document.querySelector<HTMLElement>(selector);
    if (!element('.home-title')) throw new Error('home is not rendered');
    const style = (selector: string) =>
      getComputedStyle(element(selector) as HTMLElement);
    return {
      appBackground: style('[data-testid="app"]').backgroundColor,
      bodyFont: getComputedStyle(document.body).fontFamily,
      titleFont: style('.home-title').fontFamily,
      titleSize: style('.home-title').fontSize,
      titleColor: style('.home-title').color,
      selectedChipBackground: style('[data-testid="filter-all"]')
        .backgroundColor,
      selectedChipColor: style('[data-testid="filter-all"]').color,
      chipHeight: style('[data-testid="filter-all"]').height,
      heroHeight: element('.hero')?.getBoundingClientRect().height,
      heroRadius: style('.hero').borderRadius,
      rowHeight: element('.recipe-row')?.getBoundingClientRect().height,
      rowRadius: style('.recipe-row').borderRadius
    };
  });

  expect(values.appBackground).toBe('rgb(245, 238, 225)');
  expect(values.bodyFont).toContain('Inter Variable');
  expect(values.titleFont).toContain('Fraunces Variable');
  expect(values.titleSize).toBe('34px');
  expect(values.titleColor).toBe('rgb(35, 26, 20)');
  expect(values.selectedChipBackground).toBe('rgb(35, 26, 20)');
  expect(values.selectedChipColor).toBe('rgb(248, 237, 218)');
  expect(values.chipHeight).toBe('38px');
  expect(values.heroHeight).toBe(196);
  expect(values.heroRadius).toBe('28px');
  expect(values.rowHeight).toBe(58);
  expect(values.rowRadius).toBe('18px');
});

test('recipe detail applies the recipe color and tokenized tiles', async ({
  page
}) => {
  await page.goto('/#/recipe/aster-vale');
  await page.evaluate(() => document.fonts.ready);
  const values = await page.evaluate(() => {
    const element = (selector: string) =>
      document.querySelector<HTMLElement>(selector);
    if (!element('.detail-hero')) throw new Error('recipe is not rendered');
    const style = (selector: string) =>
      getComputedStyle(element(selector) as HTMLElement);
    return {
      heroBackground: style('.detail-hero').backgroundColor,
      statRadius: style('.stat').borderRadius,
      statCount: document.querySelectorAll('.stat').length,
      stepCount: document.querySelectorAll('.detail-step').length,
      startBackground: style('.start-brew').backgroundColor,
      startColor: style('.start-brew').color
    };
  });

  expect(values.heroBackground).toBe('rgb(232, 193, 139)');
  expect(values.statRadius).toBe('14px');
  expect(values.statCount).toBe(6);
  expect(values.stepCount).toBe(4);
  expect(values.startBackground).toBe('rgb(28, 64, 53)');
  expect(values.startColor).toBe('rgb(248, 237, 218)');
});

test('timer uses the dark token set and the reference control sizes', async ({
  page
}) => {
  await page.goto('/#/brew/aster-vale');
  await page.evaluate(() => document.fonts.ready);
  const values = await page.evaluate(() => {
    const element = (selector: string) =>
      document.querySelector<HTMLElement>(selector);
    if (!element('.timer-time')) throw new Error('timer is not rendered');
    const style = (selector: string) =>
      getComputedStyle(element(selector) as HTMLElement);
    return {
      appBackground: style('[data-testid="app"]').backgroundColor,
      timeSize: style('.timer-time').fontSize,
      timeColor: style('.timer-time').color,
      primaryBackground: style('.control__button--primary').backgroundColor,
      primaryColor: style('.control__button--primary').color,
      primaryWidth: style('.control__button--primary').width,
      ringWidth: element('.timer-ring-wrap')?.getBoundingClientRect().width,
      stepCount: document.querySelectorAll('.timer-step').length
    };
  });

  expect(values.appBackground).toBe('rgb(28, 64, 53)');
  expect(values.timeSize).toBe('54px');
  expect(values.timeColor).toBe('rgb(248, 237, 218)');
  expect(values.primaryBackground).toBe('rgb(248, 237, 218)');
  expect(values.primaryColor).toBe('rgb(28, 64, 53)');
  expect(values.primaryWidth).toBe('68px');
  expect(values.ringWidth).toBe(252);
  expect(values.stepCount).toBe(4);
});
