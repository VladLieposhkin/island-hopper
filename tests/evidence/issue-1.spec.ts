import { expect, test } from './fixtures';

test('write and copy a trip postcard', async ({ page, shot, caption, highlight }) => {
  await page.goto('/');
  await caption('An empty trip has no postcard button');
  await shot('empty-trip');

  for (const name of ['Nicosia', 'Troodos', 'Paphos']) {
    await page.getByRole('button', { name: `Add ${name} to My Trip` }).click();
  }
  const write = page.getByRole('button', { name: 'Write my postcard' });
  await caption('With stops, Write my postcard appears');
  await highlight(write);
  await shot('button');

  await write.click();
  const trip = page.getByRole('region', { name: 'My Trip' });
  await expect(trip.getByRole('heading', { name: 'Greetings from Cyprus!' })).toBeVisible();
  await caption('The postcard for Nicosia, Troodos, Paphos');
  await highlight(trip.getByRole('heading', { name: 'Greetings from Cyprus!' }));
  await shot('postcard');

  await page.getByRole('button', { name: 'Move Paphos up' }).click();
  await expect(trip.getByText('Nicosia → Paphos → Troodos')).toBeVisible();
  await caption('Reordering updates the postcard straight away');
  await shot('reordered');

  await page.getByRole('button', { name: 'Copy postcard' }).click();
  await expect(page.getByRole('status')).toContainText(/Postcard copied\.|Couldn't copy/);
  await caption('Copy postcard reports the result in the status message');
  await highlight(page.getByRole('status'));
  await shot('copied');

  for (const name of ['Ayia Napa', 'Limassol', 'Larnaca']) {
    await page.getByRole('button', { name: `Add ${name} to My Trip` }).click();
  }
  await expect(trip.getByText('6 stops, 0 regrets.')).toBeVisible();
  await caption('All six destinations still fit');
  await shot('six-stops');
});
