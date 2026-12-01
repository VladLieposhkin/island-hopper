import { expect, test } from './fixtures';

// An example walkthrough of a feature the app already has. For your issue, copy this file to
// tests/evidence/issue-<n>.spec.ts, walk through your feature, and call shot() at each moment
// worth showing. Then run: npm run evidence -- tests/evidence/issue-<n>.spec.ts
//
// Every walkthrough runs twice, at desktop size and 320 px wide, and each run is recorded on video.

test('build a trip and see it on the map', async ({ page, shot }) => {
  await page.goto('/');
  await shot('empty-trip');

  for (const name of ['Nicosia', 'Troodos', 'Paphos']) {
    await page.getByRole('button', { name: `Add ${name} to My Trip` }).click();
  }
  await expect(page.getByRole('region', { name: 'My Trip' }).getByText('3 stops')).toBeVisible();
  await shot('three-stops');
});
