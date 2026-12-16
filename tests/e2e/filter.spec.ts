import { expect, test, type Page } from '@playwright/test';

// Each Playwright test gets a fresh browser context, so localStorage starts empty.

const ALL = ['Nicosia', 'Larnaca', 'Limassol', 'Paphos', 'Troodos', 'Ayia Napa'];

function filter(page: Page) {
  return page.getByRole('group', { name: 'Filter by category' });
}

function destinations(page: Page) {
  return page.getByRole('region', { name: 'Destinations' }).getByRole('heading', { level: 3 });
}

test('opens with All chosen and an empty status', async ({ page }) => {
  await page.goto('/');
  await expect(filter(page).getByRole('button', { name: 'All' })).toHaveAttribute('aria-pressed', 'true');
  await expect(destinations(page)).toHaveText(ALL);
  await expect(page.getByRole('status')).toBeEmpty();
});

test('each category shows exactly its destinations', async ({ page }) => {
  await page.goto('/');
  const expected = {
    City: ['Nicosia'],
    Coast: ['Larnaca', 'Limassol', 'Ayia Napa'],
    History: ['Paphos'],
    Mountains: ['Troodos'],
  };
  for (const [category, names] of Object.entries(expected)) {
    await filter(page).getByRole('button', { name: category }).click();
    await expect(destinations(page)).toHaveText(names);
    await expect(filter(page).getByRole('button', { name: category })).toHaveAttribute('aria-pressed', 'true');
  }
});

test('choosing All shows all six again', async ({ page }) => {
  await page.goto('/');
  await filter(page).getByRole('button', { name: 'Coast' }).click();
  await expect(destinations(page)).toHaveCount(3);
  await filter(page).getByRole('button', { name: 'All' }).click();
  await expect(destinations(page)).toHaveText(ALL);
  await expect(page.getByRole('status')).toHaveText('Showing all 6 destinations');
});

test('the filter works with Tab, Enter and Space', async ({ page }) => {
  await page.goto('/');
  const buttons = filter(page).getByRole('button');

  // The filter is the first thing in the page that takes focus after the skip link and the header.
  for (let presses = 0; presses < 10; presses++) {
    await page.keyboard.press('Tab');
    if (await buttons.first().evaluate((element) => element === document.activeElement)) break;
  }
  await expect(filter(page).getByRole('button', { name: 'All' })).toBeFocused();

  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await expect(filter(page).getByRole('button', { name: 'Coast' })).toBeFocused();
  await expect(filter(page).getByRole('button', { name: 'Coast' })).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Enter');
  await expect(filter(page).getByRole('button', { name: 'Coast' })).toHaveAttribute('aria-pressed', 'true');
  await expect(destinations(page)).toHaveText(['Larnaca', 'Limassol', 'Ayia Napa']);
  await expect(page.getByRole('status')).toHaveText('Showing 3 Coast destinations');

  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await expect(filter(page).getByRole('button', { name: 'Mountains' })).toBeFocused();
  await page.keyboard.press('Space');
  await expect(destinations(page)).toHaveText(['Troodos']);
  await expect(page.getByRole('status')).toHaveText('Showing 1 Mountains destination');

  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Shift+Tab');
  await expect(filter(page).getByRole('button', { name: 'All' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('status')).toHaveText('Showing all 6 destinations');
});

test('choosing the chosen option announces nothing', async ({ page }) => {
  await page.goto('/');
  await filter(page).getByRole('button', { name: 'All' }).click();
  await expect(page.getByRole('status')).toBeEmpty();

  await filter(page).getByRole('button', { name: 'City' }).click();
  await page.getByRole('button', { name: 'Add Nicosia to My Trip' }).click();
  await expect(page.getByRole('status')).toHaveText('Added Nicosia to My Trip.');
  await filter(page).getByRole('button', { name: 'City' }).click();
  await expect(page.getByRole('status')).toHaveText('Added Nicosia to My Trip.');
});

test('a stop hidden by the filter stays in My Trip, the count and the map', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Add Paphos to My Trip' }).click();
  await filter(page).getByRole('button', { name: 'Coast' }).click();

  await expect(destinations(page)).not.toContainText(['Paphos']);
  const trip = page.getByRole('region', { name: 'My Trip' });
  await expect(trip.getByText('1 stop')).toBeVisible();
  await expect(trip.getByRole('listitem')).toContainText('Paphos');
  await expect(trip.getByRole('img', { name: 'Map of Cyprus showing your trip: Paphos.' })).toBeVisible();
  await expect(trip.locator('[data-place="paphos"] .trip-map__number')).toHaveText('1');
});

test('Reset trip leaves the filter alone', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Add Paphos to My Trip' }).click();
  await filter(page).getByRole('button', { name: 'History' }).click();
  await page.getByRole('button', { name: 'Reset trip' }).click();
  await page.getByRole('button', { name: 'Yes, reset trip' }).click();
  await expect(filter(page).getByRole('button', { name: 'History' })).toHaveAttribute('aria-pressed', 'true');
  await expect(destinations(page)).toHaveText(['Paphos']);
});

test('a reload goes back to All', async ({ page }) => {
  await page.goto('/');
  await filter(page).getByRole('button', { name: 'Coast' }).click();
  await expect(destinations(page)).toHaveCount(3);
  await page.reload();
  await expect(filter(page).getByRole('button', { name: 'All' })).toHaveAttribute('aria-pressed', 'true');
  await expect(destinations(page)).toHaveText(ALL);
  await expect(page.getByRole('status')).toBeEmpty();
});

test.describe('at 320 CSS pixels wide', () => {
  test.use({ viewport: { width: 320, height: 640 } });

  test('all five filter options are visible with no sideways scrolling', async ({ page }) => {
    await page.goto('/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    for (const name of ['All', 'City', 'Coast', 'History', 'Mountains']) {
      const option = filter(page).getByRole('button', { name });
      await expect(option).toBeVisible();
      const box = await option.boundingBox();
      expect(box).not.toBeNull();
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(320);
    }
    await filter(page).getByRole('button', { name: 'Mountains' }).click();
    await expect(destinations(page)).toHaveText(['Troodos']);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
