import { expect, test } from './fixtures';

// Walkthrough for #2: filter destinations by category. It records evidence; the real tests are in
// tests/component/CategoryFilter.test.tsx and tests/e2e/category-filter.spec.ts.

test('filter destinations by category', async ({ page, shot, caption, highlight }) => {
  const list = page.getByRole('region', { name: 'Destinations' });
  const trip = page.getByRole('region', { name: 'My Trip' });
  const option = (name: string) => page.getByRole('group', { name: 'Filter by category' }).getByRole('button', { name, exact: true });

  await page.goto('/');
  await caption('Criterion 1: on first open All is chosen, six destinations show, the status is empty');
  await highlight(option('All'));
  await expect(option('All')).toHaveAttribute('aria-pressed', 'true');
  await expect(list.getByRole('heading', { level: 3 })).toHaveCount(6);
  await expect(page.getByRole('status')).toHaveText('');
  await shot('criterion-1-first-open');

  // Add a stop that the Mountains filter will hide, to show criterion 7 later.
  await page.getByRole('button', { name: 'Add Larnaca to My Trip' }).click();
  await expect(trip.getByText('1 stop')).toBeVisible();

  const expected: Array<[string, string[], string]> = [
    ['City', ['Nicosia'], 'Showing 1 City destination'],
    ['Coast', ['Larnaca', 'Limassol', 'Ayia Napa'], 'Showing 3 Coast destinations'],
    ['History', ['Paphos'], 'Showing 1 History destination'],
    ['Mountains', ['Troodos'], 'Showing 1 Mountains destination'],
  ];
  for (const [category, names, message] of expected) {
    await caption(`Criterion 2: ${category} shows only ${names.join(', ')}`);
    await highlight(option(category));
    await option(category).click();
    await expect(list.getByRole('heading', { level: 3 })).toHaveText(names);
    await expect(option(category)).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByRole('status')).toHaveText(message);
    await shot(`criterion-2-${category.toLowerCase()}`);
  }

  await caption('Criterion 7: Larnaca is hidden by the Mountains filter but still in My Trip, the count and the map');
  await highlight(trip);
  await expect(list.getByRole('heading', { name: 'Larnaca' })).toHaveCount(0);
  await expect(trip.getByText('1 stop')).toBeVisible();
  await expect(trip.getByRole('listitem')).toContainText('Larnaca');
  await expect(trip.getByRole('img', { name: /^Map of Cyprus.*Larnaca/ })).toBeVisible();
  await shot('criterion-7-hidden-stop-stays');

  await caption('Criterion 3: choosing All shows all six again');
  await highlight(option('All'));
  await option('All').click();
  await expect(list.getByRole('heading', { level: 3 })).toHaveCount(6);
  await expect(page.getByRole('status')).toHaveText('Showing all 6 destinations');
  await shot('criterion-3-all-again');

  await caption('Criterion 4: Tab to the filter, Space chooses Coast; focus and the chosen option are visible');
  await page.getByRole('heading', { level: 1 }).click();
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press('Tab');
    if (await option('All').evaluate((el) => el === document.activeElement)) break;
  }
  await expect(option('All')).toBeFocused();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await expect(option('Coast')).toBeFocused();
  await page.keyboard.press('Space');
  await expect(option('Coast')).toHaveAttribute('aria-pressed', 'true');
  await shot('criterion-4-keyboard-coast');
  await caption('Criteria 5 and 6: the chosen state is aria-pressed, and all five options fit at this width');
  await expect(option('Mountains')).toBeVisible();
  await shot('criterion-6-all-five-options');
});
