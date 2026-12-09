import { expect, test, type Page } from '@playwright/test';

function trip(page: Page) {
  return page.getByRole('region', { name: 'My Trip' });
}

async function add(page: Page, names: string[]) {
  for (const name of names) {
    await page.getByRole('button', { name: `Add ${name} to My Trip` }).click();
  }
}

test('the postcard is closed after a reload but the trip is still there', async ({ page }) => {
  await page.goto('/');
  await add(page, ['Nicosia', 'Troodos', 'Paphos']);
  await page.getByRole('button', { name: 'Write my postcard' }).click();
  await expect(page.getByRole('heading', { name: 'Greetings from Cyprus!' })).toBeVisible();

  await page.reload();
  await expect(trip(page).getByText('3 stops')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Greetings from Cyprus!' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Write my postcard' })).toBeVisible();
});

test('a keyboard alone can open and copy the postcard', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  await add(page, ['Nicosia', 'Troodos', 'Paphos']);

  const open = page.getByRole('button', { name: 'Write my postcard' });
  await open.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Greetings from Cyprus!' })).toBeFocused();

  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Copy postcard' })).toBeFocused();
  await page.keyboard.press('Enter');

  await expect(page.getByRole('status')).toHaveText('Postcard copied.');
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toBe(['Greetings from Cyprus!', 'Nicosia → Troodos → Paphos', '🏙️⛰️🏛️', '3 stops, 0 regrets.'].join('\n'));
});

test.describe('at 320 CSS pixels wide', () => {
  test.use({ viewport: { width: 320, height: 640 } });

  test('a six-stop postcard fits and can be copied', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/');
    await add(page, ['Nicosia', 'Larnaca', 'Limassol', 'Paphos', 'Troodos', 'Ayia Napa']);
    await page.getByRole('button', { name: 'Write my postcard' }).click();

    const copy = page.getByRole('button', { name: 'Copy postcard' });
    await copy.scrollIntoViewIfNeeded();
    await expect(copy).toBeInViewport();
    await copy.click();
    await expect(page.getByRole('status')).toHaveText('Postcard copied.');

    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    await expect(page.getByText('6 stops, 0 regrets.')).toBeVisible();
  });
});
