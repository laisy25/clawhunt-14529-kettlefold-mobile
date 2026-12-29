import { expect, test, type Page } from '@playwright/test';

async function openTimer(page: Page, route = '/#/brew/aster-vale') {
  await page.clock.install({ time: new Date('2026-12-29T09:41:00Z') });
  await page.goto(route);
  await expect(page.getByTestId('screen-brew')).toBeVisible();
}

test('opens idle at the recipe total with the first step current', async ({
  page
}) => {
  await openTimer(page);
  await expect(page.getByTestId('timer-time')).toHaveText('03:30');
  await expect(page.getByTestId('timer-step-title')).toHaveText('Bloom');
  await expect(page.getByText('Step 1 of 4')).toBeVisible();
  await expect(page.getByTestId('timer-primary')).toHaveAttribute(
    'aria-label',
    'Start timer'
  );
  await expect(page.getByTestId('timer-reset')).toBeVisible();
  await expect(page.getByTestId('timer-step-0')).toHaveAttribute(
    'data-state',
    'current'
  );
  await expect(page.getByTestId('timer-step-0')).toHaveAttribute(
    'aria-current',
    'step'
  );
  for (const index of [1, 2, 3]) {
    await expect(page.getByTestId(`timer-step-${index}`)).toHaveAttribute(
      'data-state',
      'upcoming'
    );
  }
  await expect(page.getByTestId('timer-ring')).toHaveAttribute(
    'aria-valuenow',
    '0'
  );

  await page.clock.fastForward(5_000);
  await expect(page.getByTestId('timer-time')).toHaveText('03:30');
  await expect(page.getByTestId('timer-primary')).toHaveAttribute(
    'aria-label',
    'Start timer'
  );
});

test('starts, advances, pauses, holds and resumes by the wall clock', async ({
  page
}) => {
  await openTimer(page);
  const primary = page.getByTestId('timer-primary');
  const time = page.getByTestId('timer-time');

  await primary.click();
  await expect(primary).toHaveAttribute('aria-label', 'Pause timer');
  await page.clock.fastForward(30_100);
  await expect(time).toHaveText('03:00');
  await expect(page.getByTestId('timer-status')).toHaveText(
    'Brewing. Step 1 of 4: Bloom.'
  );

  await primary.click();
  await expect(primary).toHaveAttribute('aria-label', 'Start timer');
  await page.clock.fastForward(10_000);
  await expect(time).toHaveText('03:00');
  await expect(page.getByTestId('timer-status')).toHaveText(
    'Timer paused. 3 minutes remaining.'
  );

  await primary.click();
  await expect(primary).toHaveAttribute('aria-label', 'Pause timer');
  await page.clock.fastForward(10_100);
  await expect(time).toHaveText('02:50');
});

test('shows 02:18 and a 34 percent ring 72 seconds after start', async ({
  page
}) => {
  await openTimer(page);
  await page.getByTestId('timer-primary').click();
  await page.clock.fastForward(72_050);
  await expect(page.getByTestId('timer-time')).toHaveText('02:18');
  await expect(page.getByTestId('timer-ring')).toHaveAttribute(
    'aria-valuenow',
    '34'
  );
  await expect(page.getByTestId('timer-step-title')).toHaveText('Pour 1');
  await expect(page.getByTestId('timer-step-0')).toHaveAttribute(
    'data-state',
    'done'
  );
  await expect(page.getByTestId('timer-step-1')).toHaveAttribute(
    'data-state',
    'current'
  );
});

test('crosses each step boundary at 0:45, 1:35 and 2:30', async ({ page }) => {
  await openTimer(page);
  const primary = page.getByTestId('timer-primary');
  const title = page.getByTestId('timer-step-title');
  const time = page.getByTestId('timer-time');
  const ring = page.getByTestId('timer-ring');

  await primary.click();

  await page.clock.fastForward(45_100);
  await expect(title).toHaveText('Pour 1');
  await expect(time).toHaveText('02:45');
  await expect(page.getByTestId('timer-step-0')).toHaveAttribute(
    'data-state',
    'done'
  );
  await expect(page.getByTestId('timer-step-1')).toHaveAttribute(
    'data-state',
    'current'
  );
  await expect(ring).toHaveAttribute('aria-valuenow', '21');

  await page.clock.fastForward(50_000);
  await expect(title).toHaveText('Pour 2');
  await expect(time).toHaveText('01:55');
  await expect(page.getByTestId('timer-step-2')).toHaveAttribute(
    'aria-current',
    'step'
  );

  await page.clock.fastForward(55_000);
  await expect(title).toHaveText('Finish');
  await expect(time).toHaveText('01:00');
  await expect(page.getByTestId('timer-step-3')).toHaveAttribute(
    'data-state',
    'current'
  );
});

test('reset returns to 3:30 and clears done and current state', async ({
  page
}) => {
  await openTimer(page);
  await page.getByTestId('timer-primary').click();
  await page.clock.fastForward(60_100);
  await expect(page.getByTestId('timer-time')).toHaveText('02:30');

  await page.getByTestId('timer-reset').click();
  await expect(page.getByTestId('timer-time')).toHaveText('03:30');
  await expect(page.getByTestId('timer-primary')).toHaveAttribute(
    'aria-label',
    'Start timer'
  );
  await expect(page.getByTestId('timer-step-title')).toHaveText('Bloom');
  await expect(page.getByTestId('timer-step-0')).toHaveAttribute(
    'data-state',
    'current'
  );
  await expect(page.getByTestId('timer-step-3')).toHaveAttribute(
    'data-state',
    'upcoming'
  );
});

test('auto-completes at 0:00 and offers brew again', async ({ page }) => {
  await openTimer(page);
  await page.getByTestId('timer-primary').click();
  await page.clock.fastForward(210_100);

  await expect(page.getByTestId('timer-time')).toHaveText('00:00');
  await expect(page.getByTestId('timer-step-title')).toHaveText(
    'Ready to serve'
  );
  await expect(page.getByText('Brew complete', { exact: true })).toBeVisible();
  await expect(page.getByTestId('timer-primary')).toHaveAttribute(
    'aria-label',
    'Brew again'
  );
  await expect(page.getByTestId('timer-home')).toBeVisible();
  await expect(page.getByTestId('timer-reset')).toHaveCount(0);
  await expect(page.getByTestId('timer-status')).toHaveText(
    'Brew complete. Time to serve.'
  );
  await expect(page.getByTestId('timer-ring')).toHaveAttribute(
    'aria-valuenow',
    '100'
  );
  for (const index of [0, 1, 2, 3]) {
    await expect(page.getByTestId(`timer-step-${index}`)).toHaveAttribute(
      'data-state',
      'done'
    );
  }

  await page.getByTestId('timer-primary').click();
  await expect(page.getByTestId('timer-time')).toHaveText('03:30');
  await expect(page.getByTestId('timer-primary')).toHaveAttribute(
    'aria-label',
    'Start timer'
  );
  await expect(page.getByTestId('timer-step-title')).toHaveText('Bloom');
});

test('Done leaves the timer for home', async ({ page }) => {
  await openTimer(page);
  await page.getByTestId('timer-primary').click();
  await page.clock.fastForward(210_100);
  await page.getByTestId('timer-home').click();
  await expect(page.getByTestId('screen-home')).toBeVisible();
});

test('leaving and re-entering the timer starts from 3:30 again', async ({
  page
}) => {
  await openTimer(page);
  await page.getByTestId('timer-primary').click();
  await page.clock.fastForward(30_100);
  await expect(page.getByTestId('timer-time')).toHaveText('03:00');

  await page.getByTestId('back-recipe').click();
  await expect(page.getByTestId('screen-recipe')).toBeVisible();
  await page.getByTestId('start-brew').click();
  await expect(page.getByTestId('timer-time')).toHaveText('03:30');
  await expect(page.getByTestId('timer-primary')).toHaveAttribute(
    'aria-label',
    'Start timer'
  );
});

test('uses the selected recipe total and step list', async ({ page }) => {
  await openTimer(page, '/#/brew/night-orchard');
  await expect(page.getByTestId('timer-time')).toHaveText('03:45');
  await expect(page.getByTestId('timer-step-title')).toHaveText('Bloom');
  await expect(page.locator('.timer-step')).toHaveCount(4);
  await expect(page.getByText('16 g / 250 g')).toBeVisible();
});
