# Report: #2 Spec: Filter destinations by category

## Run details

- Issue: Spec: Filter destinations by category, https://github.com/VladLieposhkin/island-hopper/issues/2
- Pack: VladLieposhkin-delivery-pack v0.4.1
- Date: 2026-12-23

## Acceptance criteria

Screenshot and video paths are relative to `.verification/issue-2/`.

| # | Criterion | Result | Evidence type | Evidence |
| --- | --- | --- | --- | --- |
| 1 | First open: All chosen, six shown, status empty | Met | test, runtime | `tests/e2e/category-filter.spec.ts` "criterion 1: first open has All chosen, six destinations and an empty status"; `tests/component/CategoryFilter.test.tsx` "criterion 1: on first open All is chosen, all six are shown and the status is empty"; `screenshots/criterion-1-first-open-desktop.png`, `screenshots/criterion-1-first-open-small-screen.png` |
| 2 | Each category shows only its destinations | Met | test, runtime | `tests/e2e/category-filter.spec.ts` "criterion 2: choosing City shows exactly its destinations" (and the same for Coast, History, Mountains); `tests/component/CategoryFilter.test.tsx` "criterion 2: choosing Coast shows exactly its destinations" (and the other three); `screenshots/criterion-2-<city\|coast\|history\|mountains>-desktop.png` and `-small-screen.png` |
| 3 | Choosing All shows all six again | Met | test, runtime | `tests/e2e/category-filter.spec.ts` "criterion 3: after City, choosing All shows all six again" (and the same for Coast, History, Mountains); `screenshots/criterion-3-all-again-desktop.png`, `screenshots/criterion-3-all-again-small-screen.png` |
| 4 | Keyboard: Tab, Enter or Space, visible focus and chosen option | Met | test, runtime | `tests/e2e/category-filter.spec.ts` "criterion 4: Tab reaches the filter and Space chooses every option, with focus visible" and "criterion 4: Enter also chooses an option"; `screenshots/criterion-4-keyboard-coast-desktop.png`, `screenshots/criterion-4-keyboard-coast-small-screen.png` (the chosen option is filled, the focused one has an outline) |
| 5 | Screen reader: chosen state and announcement | Met | test | `tests/e2e/category-filter.spec.ts` "criterion 5: chosen option is in the accessibility state and the result is announced" (reads `aria-pressed` through the role query and the `role="status"` text); `tests/component/CategoryFilter.test.tsx` "criterion 5: the chosen option is exposed in accessibility state and the result is announced". Not tested with a real screen reader, which the issue puts out of scope. |
| 6 | 320 px: five options visible, no sideways scroll | Met | test, runtime | `tests/e2e/category-filter.spec.ts` "criterion 6: all five options are visible and usable with no sideways scrolling" (in the 320 px project); `screenshots/criterion-6-all-five-options-small-screen.png` |
| 7 | Hidden stop stays in My Trip, count and map | Met | test, runtime | `tests/e2e/category-filter.spec.ts` "criterion 7: a stop hidden by the filter stays in My Trip, the count and the map"; `tests/component/CategoryFilter.test.tsx` "criterion 7: stops hidden by the filter stay in My Trip, the count and the map"; `screenshots/criterion-7-hidden-stop-stays-desktop.png`, `screenshots/criterion-7-hidden-stop-stays-small-screen.png` |
| 8 | After a reload, the filter is back to All | Met | test | `tests/e2e/category-filter.spec.ts` "criterion 8: after a reload the filter is back to All and is not saved". The reload behaviour comes from the author's answer, see Clarifications. |
| 9 | Existing tests pass, new tests cover the filter, verify passes | Met | static | `verify.log`: "Tests  54 passed (54)" and "21 passed" for the browser tests. `.verification/issue-2/red.log` shows the new tests failed before the change. |

Video of each walkthrough: `video/filter-destinations-by-category-desktop.webm`, `video/filter-destinations-by-category-small-screen.webm`.

## Clarifications

- When I reload the page, should the chosen category stay chosen, or should the filter go back to All?: answered by @VladLieposhkin (the spec author) in https://github.com/VladLieposhkin/island-hopper/issues/2#issuecomment-7769279679: go back to All, don't save the filter.

## Edge cases

- Choosing the already-chosen option changes nothing and announces nothing: `tests/component/CategoryFilter.test.tsx` "edge case: choosing the already-chosen option changes nothing and announces nothing"; `tests/e2e/category-filter.spec.ts` "edge case: choosing the already-chosen option announces nothing new".
- Reset trip doesn't change the filter: `tests/component/CategoryFilter.test.tsx` "edge case: Reset trip clears My Trip and leaves the filter alone"; `tests/e2e/category-filter.spec.ts` "edge case: Reset trip leaves the filter as it was".

## Files changed

- `src/components/CategoryFilter.tsx` (new): group of five toggle buttons with `aria-pressed`.
- `src/components/DestinationList.tsx`: shows the filter and only the matching destinations.
- `src/App.tsx`: filter state (not persisted) and the status announcements.
- `src/index.css`: filter layout (wraps at 320 px) and the chosen style.
- `tests/component/CategoryFilter.test.tsx`, `tests/e2e/category-filter.spec.ts`: new tests, written by the test-designer agent and locked in commit `0a87fdb7`.
- `tests/evidence/issue-2.spec.ts`: runtime walkthrough.

## Commands run

- `npm run verify` on `main` before changes: passed (39 unit and component tests, 4 browser tests).
- `npm run verify > red.log` with the new tests: failed, 15 new component tests failed. The first two attempts failed earlier, on type errors in the test files, and the test-designer fixed them.
- `npm run verify > verify.log`: passed (54 unit and component tests, 21 browser tests). It ran again after the CSS fix.
- `python3 .claude/hooks/VladLieposhkin-delivery-pack/scripts/check_tests_unchanged.py 2`: "2 locked test file(s) unchanged since 0a87fdb7".
- `npm run evidence -- tests/evidence/issue-2.spec.ts`: passed at desktop size and 320 px wide. The first run's screenshots showed the chosen option unstyled, because of a CSS ordering bug. I fixed it, ran verify again and recorded again.

## Not verified

- Nothing in the criteria is left unverified. A real screen reader wasn't used, which the issue lists as out of scope.
