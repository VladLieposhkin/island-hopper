# Report: #2 Spec: Filter destinations by category

## Run details

- Issue: Spec: Filter destinations by category, https://github.com/VladLieposhkin/island-hopper/issues/2
- Pack: VladLieposhkin-delivery-pack v0.2.7
- Date: 2026-12-16

## Acceptance criteria

| # | Criterion | Result | Evidence type | Evidence |
| --- | --- | --- | --- | --- |
| 1 | On open: All chosen, all shown, status empty | Met | test, runtime | `tests/e2e/filter.spec.ts` "opens with All chosen and an empty status"; `tests/component/App.test.tsx` "starts with All chosen, all six destinations and an empty status"; `screenshots/criterion-1-open-desktop.png`, `screenshots/criterion-1-open-small-screen.png` |
| 2 | Each category shows exactly its destinations | Met | test, runtime | `tests/e2e/filter.spec.ts` "each category shows exactly its destinations" (City, Coast, History, Mountains, exact names); `tests/unit/filter.test.ts` "returns exactly the destinations of each category"; `screenshots/criterion-2-<category>-desktop.png` |
| 3 | All shows all six again | Met | test, runtime | `tests/e2e/filter.spec.ts` "choosing All shows all six again"; `screenshots/criterion-3-all-desktop.png` |
| 4 | Keyboard, screen reader and 320 px | Not verified | test, runtime | `tests/e2e/filter.spec.ts` "the filter works with Tab, Enter and Space" (real Tab, Enter, Space, Shift+Tab; focus, `aria-pressed`, status text) and "at 320 CSS pixels wide › all five filter options are visible with no sideways scrolling"; `screenshots/criterion-4-focus-small-screen.png`, `screenshots/criterion-4-chosen-and-status-desktop.png`. Not verified: a real screen reader was not run. The chosen option is exposed as `aria-pressed` (read as "pressed"), not the word "selected" |
| 5 | Hidden stop stays in My Trip, count and map | Met | test, runtime | `tests/e2e/filter.spec.ts` "a stop hidden by the filter stays in My Trip, the count and the map"; `tests/component/App.test.tsx` "keeps a stop hidden by the filter in My Trip, the stop count and the map"; `screenshots/criterion-5-hidden-stop-desktop.png` |
| 6 | Existing tests pass, new tests, verify passes | Met | static | `verify.log`: "Tests  49 passed (49)" and "13 passed"; exit code 0 |

## Clarifications

- Should the chosen category survive a reload? Answered by VladLieposhkin in https://github.com/VladLieposhkin/island-hopper/issues/2#issuecomment-7769279679: go back to All, don't save the filter.

## Edge cases

- Choosing the chosen option announces nothing: `tests/e2e/filter.spec.ts` "choosing the chosen option announces nothing"; `tests/component/App.test.tsx` "announces nothing when the chosen option is chosen again"
- Reset trip leaves the filter alone: `tests/e2e/filter.spec.ts` "Reset trip leaves the filter alone"; `tests/component/App.test.tsx` "is not changed by Reset trip"
- Reload goes back to All: `tests/e2e/filter.spec.ts` "a reload goes back to All"

## Files changed

- New: `src/lib/filter.ts`, `src/components/CategoryFilter.tsx`, `tests/unit/filter.test.ts`, `tests/e2e/filter.spec.ts`, `tests/evidence/issue-2.spec.ts`
- Changed: `src/App.tsx`, `src/components/DestinationList.tsx`, `src/index.css`, `tests/component/App.test.tsx` (tests added only)

## Commands run

- `npm run verify` (before changes, and after: saved in `verify.log`)
- `npm run evidence -- tests/evidence/issue-2.spec.ts`

## Not verified

- Criterion 4, screen reader: no real screen reader was used. Only the accessibility attributes and status text were checked.
- Wording choice: one result reads "Showing 1 City destination" (singular). The issue only gives the plural examples.
