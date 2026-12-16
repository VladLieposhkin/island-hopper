# Plan: #2 Spec: Filter destinations by category

## Acceptance criteria

| Criterion | How it's met | Proved by | Evidence type |
| --- | --- | --- | --- |
| 1. On open: All chosen, all shown, status empty | `App` keeps `category` state, default `'All'`; not saved to storage. All button has `aria-pressed="true"`. | `tests/component/App.test.tsx` "starts with All chosen, all six destinations and an empty status"; `tests/e2e/filter.spec.ts` "opens with All chosen and an empty status"; runtime screenshot | test, runtime |
| 2. Each category shows exactly its destinations | `filterDestinations` in `src/lib/filter.ts`; `DestinationList` renders the filtered list. | `tests/e2e/filter.spec.ts` "each category shows exactly its destinations" (all four categories, exact names); `tests/unit/filter.test.ts`; runtime screenshots per category | test, runtime |
| 3. All after a category shows all six again | Same state; All option resets the filter. | `tests/e2e/filter.spec.ts` "choosing All shows all six again" | test, runtime |
| 4. Keyboard, screen reader, 320 px | Filter is a `role="group"` named "Filter by category" with five real `<button>`s; chosen one has `aria-pressed="true"` (read as "Coast, toggle button, pressed"); visible `:focus-visible` plus a distinct chosen style; buttons wrap (`flex-wrap`) so nothing is cut off. Status line announces the result. | `tests/e2e/filter.spec.ts` "the filter works with Tab, Enter and Space" (real key presses, checks `aria-pressed`, focus, status text); `tests/e2e/filter.spec.ts` "at 320 px all five options are visible with no sideways scrolling"; runtime screenshots/video | test, runtime |
| 5. Hidden stop stays in My Trip, count and map | Filter only changes the list passed to `DestinationList`; `trip` is untouched. | `tests/e2e/filter.spec.ts` "a stop hidden by the filter stays in My Trip, the count and the map"; `tests/component/App.test.tsx` same idea; runtime screenshot | test, runtime |
| 6. Existing tests pass, new tests, verify passes | No existing test changed. | `verify.log` | static |

## Files to change

- `src/lib/filter.ts` (new): `CATEGORY_OPTIONS`, `filterDestinations`, `filterStatusMessage` (pure logic).
- `src/components/CategoryFilter.tsx` (new): the button group.
- `src/components/DestinationList.tsx`: render the filter above the list; takes `category`, `onCategoryChange`.
- `src/App.tsx`: `category` state, handler that announces via `setStatus` and does nothing when the same option is chosen; pass the filtered list.
- `src/index.css`: filter styles (wrap, focus, chosen state).
- `tests/unit/filter.test.ts`, `tests/component/App.test.tsx` (add tests only), `tests/e2e/filter.spec.ts` (new), `tests/evidence/issue-2.spec.ts` (new walkthrough).

## Clarifications

- Should the chosen category survive a reload? Answered by VladLieposhkin in https://github.com/VladLieposhkin/island-hopper/issues/2#issuecomment-7769279679: no, it goes back to All; the filter is not saved.

## Interpretation (not an assumption the user was asked about)

- "Coast, selected" for a screen reader is met with `aria-pressed` buttons, so every option works with Tab then Enter or Space (radios would need arrow keys). Screen readers say "pressed" rather than the word "selected".
- Singular wording for one result: "Showing 1 City destination".

## Edge cases

- Choosing the already-chosen option: no state change, status unchanged. `tests/e2e/filter.spec.ts` "choosing the chosen option announces nothing" and component test.
- Reset trip doesn't change the filter: `tests/component/App.test.tsx` "Reset trip keeps the chosen filter".
- Reload returns to All: `tests/e2e/filter.spec.ts` "a reload goes back to All".
