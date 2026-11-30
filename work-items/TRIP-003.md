# TRIP-003: Trip notes

| Field | Value |
| --- | --- |
| ID | TRIP-003 |
| Title | Trip notes |
| Type | Feature |

## User story

As an explorer, I want to add a short note to each selected destination so that I can remember what I plan to do there.

## Context

- Selected stops are rendered by `src/components/TripPanel.tsx`.
- The trip is saved as an ordered array of destination IDs under the `localStorage` key `island-hopper:trip`. Existing saved trips must keep loading after this change. If the storage format changes, old data must be migrated or read safely.
- Removing a stop and resetting the trip are existing behaviours. Notes must follow them.

## Acceptance criteria

1. Each selected destination has an editable note.
2. A note may contain up to 200 characters.
3. The remaining character count is shown.
4. Input beyond 200 characters is prevented.
5. Notes persist after reload.
6. Removing a destination also removes its note.
7. Re-adding that destination starts with an empty note.
8. Notes have accessible labels containing the destination name.

## Out of scope

- Rich text
- Sharing notes
- Notes for destinations not in the trip

## Verification notes

- Criterion 4 applies to typing and pasting. Test both, for example by typing past the limit and by pasting a 250-character string.
- Criterion 3: the remaining count should be perceivable by screen-reader users without announcing on every keystroke. Associating it with the field (for example `aria-describedby`) is acceptable.
- Criterion 6 and 7: add a stop, write a note, remove the stop, re-add it, and confirm the note is empty. Also reload between steps to confirm no orphaned note is restored.
- Resetting the trip should also clear notes. This follows from criterion 6, and a delivery should say whether it tested it.
- Confirm that a trip saved by the baseline (an array of IDs) still loads after the change.
- `npm run verify` must pass.
