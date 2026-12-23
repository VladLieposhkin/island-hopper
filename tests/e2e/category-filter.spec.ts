import { expect, test, type Locator, type Page } from '@playwright/test';

// Semantics are not fixed by the issue: options may be radios (checked) or toggle buttons (pressed).
// Each Playwright test gets a fresh browser context, so localStorage starts empty.

const CATEGORIES = ['All', 'City', 'Coast', 'History', 'Mountains'] as const;
type Category = (typeof CATEGORIES)[number];
const FILTERED = ['City', 'Coast', 'History', 'Mountains'] as const;

const EXPECTED: Record<Category, string[]> = {
  All: ['Nicosia', 'Larnaca', 'Limassol', 'Paphos', 'Troodos', 'Ayia Napa'],
  City: ['Nicosia'],
  Coast: ['Larnaca', 'Limassol', 'Ayia Napa'],
  History: ['Paphos'],
  Mountains: ['Troodos'],
};

const ANNOUNCEMENT: Record<Category, string> = {
  All: 'Showing all 6 destinations',
  City: 'Showing 1 City destination',
  Coast: 'Showing 3 Coast destinations',
  History: 'Showing 1 History destination',
  Mountains: 'Showing 1 Mountains destination',
};

function option(page: Page, name: Category): Locator {
  const exact = new RegExp(`^${name}$`);
  return page.getByRole('radio', { name: exact }).or(page.getByRole('button', { name: exact }));
}

async function chosenState(locator: Locator) {
  return locator.evaluate((el) => {
    if (el instanceof HTMLInputElement && el.type === 'radio') return el.checked;
    return (el.getAttribute('aria-checked') ?? el.getAttribute('aria-pressed')) === 'true';
  });
}

async function expectOnlyChosen(page: Page, name: Category) {
  for (const category of CATEGORIES) {
    await expect.poll(() => chosenState(option(page, category)), { message: `${category} chosen` }).toBe(
      category === name,
    );
  }
}

async function expectShown(page: Page, names: string[]) {
  const headings = page.getByRole('region', { name: 'Destinations' }).getByRole('heading', { level: 3 });
  await expect(headings).toHaveText(names);
}

async function box(locator: Locator) {
  const result = await locator.boundingBox();
  if (!result) throw new Error('Element has no bounding box (not rendered)');
  return result;
}

function trip(page: Page) {
  return page.getByRole('region', { name: 'My Trip' });
}

test('criterion 1: first open has All chosen, six destinations and an empty status', async ({ page }) => {
  await page.goto('/');
  for (const category of CATEGORIES) await expect(option(page, category)).toBeVisible();
  await expectOnlyChosen(page, 'All');
  await expectShown(page, EXPECTED.All);
  await expect(page.getByRole('status')).toHaveText('');

  const filterBox = await box(option(page, 'All'));
  const firstCard = await box(
    page.getByRole('region', { name: 'Destinations' }).getByRole('heading', { level: 3 }).first(),
  );
  expect(filterBox.y).toBeLessThan(firstCard.y);
});

for (const category of FILTERED) {
  test(`criterion 2: choosing ${category} shows exactly its destinations`, async ({ page }) => {
    await page.goto('/');
    await option(page, category).click();
    await expectShown(page, EXPECTED[category]);
    await expectOnlyChosen(page, category);
  });

  test(`criterion 3: after ${category}, choosing All shows all six again`, async ({ page }) => {
    await page.goto('/');
    await option(page, category).click();
    await expectShown(page, EXPECTED[category]);
    await option(page, 'All').click();
    await expectShown(page, EXPECTED.All);
    await expectOnlyChosen(page, 'All');
  });
}

test('criterion 4: Tab reaches the filter and Space chooses every option, with focus visible', async ({ page }) => {
  await page.goto('/');

  // Tab from the top of the page until focus lands on one of the filter options.
  const anyOption = CATEGORIES.map((c) => option(page, c)).reduce((a, b) => a.or(b));
  let reached = false;
  for (let i = 0; i < 12 && !reached; i++) {
    await page.keyboard.press('Tab');
    reached = await anyOption.evaluateAll((els) => els.some((el) => el === document.activeElement));
  }
  expect(reached, 'Tab reaches the category filter').toBe(true);

  const focusedLooksFocused = await page.evaluate(() => {
    const el = document.activeElement;
    if (!(el instanceof HTMLElement)) return false;
    const style = getComputedStyle(el);
    const outline = style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0;
    return el.matches(':focus-visible') && (outline || style.boxShadow !== 'none');
  });
  expect(focusedLooksFocused, 'focused option has a visible focus indicator').toBe(true);

  for (const category of ['Coast', 'City', 'History', 'Mountains', 'All'] as const) {
    await option(page, category).focus();
    await expect(option(page, category)).toBeFocused();
    await page.keyboard.press('Space');
    await expectShown(page, EXPECTED[category]);
    await expectOnlyChosen(page, category);
  }
});

test('criterion 4: Enter also chooses an option', async ({ page }) => {
  await page.goto('/');
  await option(page, 'History').focus();
  await page.keyboard.press('Enter');
  await expectShown(page, EXPECTED.History);
  await expectOnlyChosen(page, 'History');
});

test('criterion 5: chosen option is in the accessibility state and the result is announced', async ({ page }) => {
  await page.goto('/');
  for (const category of ['Coast', 'City', 'History', 'Mountains', 'All'] as const) {
    await option(page, category).click();
    await expectOnlyChosen(page, category);
    await expect(page.getByRole('status')).toHaveText(ANNOUNCEMENT[category]);
  }
});

test('criterion 7: a stop hidden by the filter stays in My Trip, the count and the map', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Add Paphos to My Trip' }).click();
  await page.getByRole('button', { name: 'Add Larnaca to My Trip' }).click();

  await option(page, 'Mountains').click();
  await expectShown(page, ['Troodos']);

  const items = trip(page).getByRole('listitem');
  await expect(items).toHaveCount(2);
  await expect(items.nth(0)).toContainText('Paphos');
  await expect(items.nth(1)).toContainText('Larnaca');
  await expect(trip(page).getByText('2 stops')).toBeVisible();
  await expect(trip(page).getByRole('img', { name: /^Map of Cyprus/ })).toHaveAccessibleName(
    'Map of Cyprus showing your route: Paphos, then Larnaca.',
  );
});

test('criterion 8: after a reload the filter is back to All and is not saved', async ({ page }) => {
  await page.goto('/');
  await option(page, 'Mountains').click();
  await expectShown(page, EXPECTED.Mountains);

  await page.reload();

  await expectOnlyChosen(page, 'All');
  await expectShown(page, EXPECTED.All);
  await expect(page.getByRole('status')).toHaveText('');
  const stored = await page.evaluate(() => JSON.stringify({ ...localStorage, ...sessionStorage }));
  expect(stored).not.toMatch(/mountains/i);
});

test('edge case: choosing the already-chosen option announces nothing new', async ({ page }) => {
  await page.goto('/');
  await option(page, 'Coast').click();
  await page.getByRole('button', { name: 'Add Larnaca to My Trip' }).click();
  await expect(page.getByRole('status')).toHaveText('Added Larnaca to My Trip.');

  await option(page, 'Coast').click();
  await expect(page.getByRole('status')).toHaveText('Added Larnaca to My Trip.');
  await expectShown(page, EXPECTED.Coast);
});

test('edge case: Reset trip leaves the filter as it was', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Add Larnaca to My Trip' }).click();
  await option(page, 'Coast').click();
  await page.getByRole('button', { name: 'Reset trip' }).click();
  await page.getByRole('button', { name: 'Yes, reset trip' }).click();
  await expect(trip(page).getByText('0 stops')).toBeVisible();
  await expectOnlyChosen(page, 'Coast');
  await expectShown(page, EXPECTED.Coast);
});

test.describe('at 320 CSS pixels wide', () => {
  test.use({ viewport: { width: 320, height: 640 } });

  test('criterion 6: all five options are visible and usable with no sideways scrolling', async ({ page }) => {
    await page.goto('/');

    for (const category of CATEGORIES) {
      const el = option(page, category);
      await el.scrollIntoViewIfNeeded();
      await expect(el).toBeInViewport();
      const rect = await box(el);
      expect(rect.x, `${category} not cut off on the left`).toBeGreaterThanOrEqual(0);
      expect(rect.x + rect.width, `${category} not cut off on the right`).toBeLessThanOrEqual(320);
    }

    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);

    await option(page, 'Mountains').click();
    await expectShown(page, EXPECTED.Mountains);
    await expectOnlyChosen(page, 'Mountains');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
