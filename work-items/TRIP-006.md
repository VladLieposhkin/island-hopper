# TRIP-006: Destination search

| Field | Value |
| --- | --- |
| ID | TRIP-006 |
| Title | Destination search |
| Type | Feature |

## User story

As an explorer, I want to search destinations by name so that I can find one quickly.

## Context

- The destination list is rendered by `src/components/DestinationList.tsx` from the seed data in `src/data/destinations.ts`.
- The baseline has no form controls, so this introduces the first text input.
- Search matches the destination name only. Descriptions and categories are not searched.

## Acceptance criteria

1. A labelled search input appears above the destination list.
2. Matching is case-insensitive.
3. Leading and trailing whitespace is ignored.
4. An empty query shows all destinations.
5. No matches displays a helpful empty state.
6. Search does not alter the current trip.
7. Search text is not persisted after a reload.
8. A clear control is available when the query is non-empty.

## Out of scope

- Description search
- Fuzzy matching
- Search suggestions

## Verification notes

- Criterion 1: the label must be programmatically associated with the input, not only a placeholder.
- Criteria 2 and 3: for example `"  PAPHOS "` finds Paphos and `"ayia"` finds Ayia Napa. A query containing only spaces counts as empty (criterion 4).
- Decide and state whether matching is "contains" or "starts with". Both meet the criteria; "contains" is the usual expectation.
- Criterion 5: the empty state should name the query or suggest clearing it. Consider announcing the result count through a live region so screen-reader users know the list changed.
- Criterion 8: the clear control needs an accessible name, should return focus to the search input, and should not be present (or should not be operable) when the query is empty.
- Criterion 7: type a query, reload, and confirm the input is empty and all six destinations are shown.
- `npm run verify` must pass.
