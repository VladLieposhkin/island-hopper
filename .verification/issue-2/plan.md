# Plan for #2: Filter destinations by category

## Criteria

| Criterion | How it's met | Proved by | Evidence type |
| --- | --- | --- | --- |
| 1. First open: All chosen, six shown, status empty | `category` state starts as `'All'`; status starts `''`; All button has `aria-pressed="true"` | `tests/component/CategoryFilter.test.tsx` "criterion 1: …"; `tests/e2e/category-filter.spec.ts` "criterion 1: …"; screenshot | test, runtime |
| 2. Each category shows only its destinations | `DestinationList` filters by `category` | component + e2e "criterion 2: …"; screenshots | test, runtime |
| 3. All shows all six again | Choosing All clears the filter | component + e2e "criterion 3: …"; screenshot | test, runtime |
| 4. Keyboard: Tab, Enter/Space, visible focus and chosen | Native `<button>`s in a group; existing `:focus-visible` outline; chosen option styled and `aria-pressed` | e2e "criterion 4: …" (two tests); component "criterion 4: …"; screenshot | test, runtime |
| 5. Screen reader: chosen state and status announcement | `aria-pressed` on each option; announcement in the existing `role="status"` region | component + e2e "criterion 5: …" | test |
| 6. 320 px: five options visible, no sideways scroll | Options wrap (`flex-wrap`) | e2e "criterion 6: …"; 320 px screenshot | test, runtime |
| 7. Hidden stop stays in My Trip, count, map | Filter applies only to the list passed to `DestinationList`; trip untouched | component + e2e "criterion 7: …"; screenshot | test, runtime |
| 8. Reload resets to All | Filter is plain React state and is not persisted (author's answer) | e2e "criterion 8: …" | test |
| 9. Existing tests pass, new tests cover filter, verify passes | — | `verify.log` | static |

## Files to change

- `src/App.tsx`: holds `category` state and `handleFilter`. It sets the status message only when the category actually changes, and passes the filter down.
- `src/components/DestinationList.tsx`: renders the filter group above the list and shows only matching destinations.
- `src/components/CategoryFilter.tsx` (new): a group of five toggle buttons using `aria-pressed`.
- `src/index.css`: styles for the filter (wrapping, chosen state).
- `tests/evidence/issue-2.spec.ts`: runtime walkthrough.

## Clarifications

- Reload: the filter goes back to All and isn't saved. Answered by @VladLieposhkin in https://github.com/VladLieposhkin/island-hopper/issues/2#issuecomment-7769279679.

## Edge cases

- Choosing the already-chosen option: the handler returns early, so there is no state change and no announcement. Covered by the "edge case: choosing the already-chosen option…" tests.
- Reset trip leaves the filter alone: `handleReset` doesn't touch `category`. Covered by the "edge case: Reset trip…" tests.
- Status wording: "Showing 3 Coast destinations", "Showing 1 City destination", "Showing all 6 destinations". The count is computed and the word is singular when the count is 1.
