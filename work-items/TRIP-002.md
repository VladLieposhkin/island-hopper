# TRIP-002: Filter by category

| Field | Value |
| --- | --- |
| ID | TRIP-002 |
| Title | Filter by category |
| Type | Feature |

## User story

As an explorer, I want to filter destinations by category so that I can find places that match my interests.

## Context

- Every destination in `src/data/destinations.ts` has exactly one `category`: `City`, `Coast`, `History` or `Mountains`.
- With the current seed data every category has at least one destination, so the empty state in criterion 5 cannot be reached through the UI alone. It must still be implemented and tested, for example with a unit or component test that supplies different data.
- The destination list is rendered by `src/components/DestinationList.tsx`. The trip is held in `src/App.tsx`.

## Acceptance criteria

1. Available filters are `All`, `City`, `Coast`, `Mountains`, and `History`.
2. `All` is selected initially.
3. Choosing a category displays only matching destinations.
4. The selected filter is identifiable without relying only on colour.
5. An empty result displays a helpful message.
6. Filtering does not remove destinations from the current trip.
7. The filter resets to `All` after page reload.

## Out of scope

- Combining multiple category filters
- Persisting the filter
- Free-text search

## Verification notes

- The filter control must be keyboard operable and must expose which option is selected to assistive technology (for example a radio group, or buttons with `aria-pressed`).
- Criterion 4: the selected option needs a non-colour indicator such as a check mark, underline, border change or text.
- Criterion 6: add a destination, filter it out of view, and confirm it is still in My Trip with the same stop count.
- Criterion 7: choose a category, reload, and confirm `All` is selected and all six destinations are shown.
- Nothing about the filter may be written to `localStorage`.
- `npm run verify` must pass.
