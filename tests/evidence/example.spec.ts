import { expect, test } from './fixtures';

// An example walkthrough of a feature the app already has. For your issue, copy this file to
// tests/evidence/issue-<n>.spec.ts, walk through your feature, and call shot() at each moment
// worth showing. Then run: npm run evidence -- tests/evidence/issue-<n>.spec.ts
//
// Every walkthrough runs twice, at desktop size and 320 px wide, and each run is recorded on video.
// caption() and highlight() are optional: they label what each moment proves.

test('build a trip and see it on the map', async ({ page, shot, caption, highlight }) => {
  await page.goto('/');
  await caption('Start: an empty trip');
  await shot('empty-trip');

  for (const name of ['Nicosia', 'Troodos', 'Paphos']) {
    const add = page.getByRole('button', { name: `Add ${name} to My Trip` });
    await highlight(add);
    await add.click();
  }

  const trip = page.getByRole('region', { name: 'My Trip' });
  await expect(trip.getByText('3 stops')).toBeVisible();
  await caption('Three stops, numbered on the map in trip order');
  await highlight(trip);
  await shot('three-stops');
});
