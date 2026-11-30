# Baseline

This file defines the Island Hopper baseline that every delivery package starts from.

## What exists

- Six destination cards from local seed data: Nicosia (City), Larnaca (Coast), Limassol (Coast), Paphos (History), Troodos (Mountains), Ayia Napa (Coast). Each has a stable ID, name, category, short description, an emoji with a text alternative, and an "Add *name* to My Trip" button.
- Adding a destination to My Trip. A destination can appear only once. When added, its card button reads "✓ *name* is in My Trip" and does nothing.
- Removing a stop, with focus moving to the next stop or the My Trip heading.
- Reordering with "Move *name* up" and "Move *name* down" buttons. Focus follows the moved stop.
- A stop count ("0 stops", "1 stop", "3 stops").
- Reset with an inline confirmation. Focus starts on Cancel. Cancel or Escape returns focus to "Reset trip". Confirming empties the trip and moves focus to the My Trip heading.
- Persistence of the trip as an ordered array of IDs in `localStorage` under `island-hopper:trip`. Unknown IDs, duplicates and corrupt data are ignored.
- A status live region announcing each change.
- Keyboard operation, visible focus, a skip link and a layout that works at 320 CSS pixels.
- A light colour scheme only.

## What intentionally does not exist

These belong to the work items and must not be in the baseline:

| Not present | Work item |
| --- | --- |
| Favourites, or showing only favourites | TRIP-001 |
| Category filter | TRIP-002 |
| Notes on trip stops | TRIP-003 |
| Badges or achievements | TRIP-004 |
| Dark theme, theme toggle or `prefers-color-scheme` styles | TRIP-005 |
| Search input or any text input | TRIP-006 |
| Any "excitement" features (animation, sound, confetti, gamification) | TRIP-007 |

Also absent by design: backend, authentication, database, external APIs, maps, routing, state-management or component libraries, CSS frameworks, analytics, external images or fonts, and any network requests at runtime.

## Expected UI states

Screenshots of the production build are in [`docs/baseline/`](docs/baseline/):

| State | Screenshot | What you should see |
| --- | --- | --- |
| Empty trip, desktop | [`empty-desktop.png`](docs/baseline/empty-desktop.png) | Header "Island Hopper" with the subtitle, six cards in a grid, and a My Trip panel showing "0 stops" and "Your trip is empty." No Reset button. |
| Trip with stops, desktop | [`trip-desktop.png`](docs/baseline/trip-desktop.png) | Three numbered stops with ↑, ↓ and ✕ buttons; "3 stops"; the first stop's ↑ and the last stop's ↓ disabled; added cards show "✓ … is in My Trip"; a "Reset trip" button. |
| Reset confirmation | [`reset-confirmation.png`](docs/baseline/reset-confirmation.png) | "Reset your trip?" with "Yes, reset trip" and "Cancel". |
| 320 px wide | [`trip-320px.png`](docs/baseline/trip-320px.png) | Single column, no horizontal scrolling, all buttons reachable. |

## Verification command

```sh
npm ci
npx playwright install chromium
npm run verify
```

`npm run verify` runs lint, typecheck, unit and component tests, the production build and the Playwright tests, and fails on the first failure.

## Recording the baseline commit

The commit hash cannot be written into this file before it exists, and writing it in afterwards would itself create a new commit. Record the baseline with a tag instead:

1. Make the initial commit of this repository on `main`.
2. Confirm `npm ci && npm run verify` passes on that commit.
3. Tag it and push the tag:

   ```sh
   git tag -a baseline-v1 -m "Island Hopper evaluation baseline v1"
   git push origin baseline-v1
   ```

4. Print the hash and publish it with the exercise instructions and in every evaluation record:

   ```sh
   git rev-parse baseline-v1^{commit}
   ```

5. Optionally, add the hash to the table below in a later documentation-only commit. Evaluations still start from the tag, not from that later commit.

| Baseline | Tag | Commit |
| --- | --- | --- |
| v1 | `baseline-v1` | *Not yet recorded. Fill in after tagging.* |

If the baseline ever changes, create `baseline-v2` and do not compare results across baselines.
