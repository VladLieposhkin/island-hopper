import { expect, test } from './fixtures';

// Walkthrough for #2: filter destinations by category. Records evidence; the real tests are in tests/e2e/filter.spec.ts.

test('filter destinations by category', async ({ page, shot, caption, highlight }) => {
  const filter = page.getByRole('group', { name: 'Filter by category' });
  const names = page.getByRole('region', { name: 'Destinations' }).getByRole('heading', { level: 3 });
  const status = page.getByRole('status');

  await page.goto('/');
  await expect(names).toHaveCount(6);
  await caption('Criterion 1: on open, All is chosen, six destinations show, the status message is empty');
  await highlight(filter);
  await shot('criterion-1-open');

  const expected: Array<[string, string[]]> = [
    ['City', ['Nicosia']],
    ['Coast', ['Larnaca', 'Limassol', 'Ayia Napa']],
    ['History', ['Paphos']],
    ['Mountains', ['Troodos']],
  ];
  for (const [category, list] of expected) {
    const option = filter.getByRole('button', { name: category });
    await highlight(option);
    await option.click();
    await expect(names).toHaveText(list);
    await caption(`Criterion 2: ${category} shows only ${list.join(', ')}`);
    await shot(`criterion-2-${category}`);
  }

  await filter.getByRole('button', { name: 'All' }).click();
  await expect(names).toHaveCount(6);
  await expect(status).toHaveText('Showing all 6 destinations');
  await caption('Criterion 3: All shows all six again');
  await highlight(filter.getByRole('button', { name: 'All' }));
  await shot('criterion-3-all');

  await page.getByRole('button', { name: 'Add Paphos to My Trip' }).click();
  await filter.getByRole('button', { name: 'Coast' }).click();
  await expect(names).toHaveCount(3);
  await caption('Criterion 5: Paphos is hidden by Coast but stays in My Trip, the count and the map');
  await highlight(page.getByRole('region', { name: 'My Trip' }));
  await shot('criterion-5-hidden-stop');

  // Criterion 4: real keys. Tab from the top until the filter has focus, then choose with Enter and Space.
  await page.reload();
  await expect(names).toHaveCount(6);
  for (let presses = 0; presses < 10; presses++) {
    await page.keyboard.press('Tab');
    if (await filter.getByRole('button', { name: 'All' }).evaluate((element) => element === document.activeElement)) break;
  }
  await expect(filter.getByRole('button', { name: 'All' })).toBeFocused();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await caption('Criterion 4: Tab reaches Coast, focus is visible');
  await shot('criterion-4-focus');
  await page.keyboard.press('Enter');
  await expect(status).toHaveText('Showing 3 Coast destinations');
  await caption('Criterion 4: Enter chose Coast; it is marked chosen and the status message announces the result');
  await highlight(status);
  await shot('criterion-4-chosen-and-status');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Space');
  await expect(names).toHaveText(['Troodos']);
  await caption('Criterion 4: Space chose Mountains');
  await highlight(filter);
  await shot('criterion-4-space');
});
