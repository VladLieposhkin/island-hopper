# TRIP-004: Explorer badges

| Field | Value |
| --- | --- |
| ID | TRIP-004 |
| Title | Explorer badges |
| Type | Feature |

## User story

As an explorer, I want to earn badges while building my trip so that planning feels more playful.

## Context

- Categories come from `src/data/destinations.ts`: Nicosia (`City`), Larnaca (`Coast`), Limassol (`Coast`), Paphos (`History`), Troodos (`Mountains`), Ayia Napa (`Coast`).
- The trip summary (title and stop count) is rendered in `src/components/TripPanel.tsx`.
- Pure trip logic lives in `src/lib/trip.ts` and is unit tested in `tests/unit/trip.test.ts`. Badge rules are well suited to the same treatment.

## Acceptance criteria

1. Selecting any three destinations awards `Island Explorer`.
2. Selecting at least one Coast destination and Troodos awards `Sea to Summit`.
3. Selecting destinations from all four categories awards `Cyprus Champion`.
4. Earned badges appear in the trip summary.
5. Badge conditions are available as text.
6. A badge is removed when its condition is no longer satisfied.
7. Badges are derived from the trip and are not separately persisted.

## Out of scope

- User-created badges
- Animations
- External rewards

## Verification notes

- "Any three destinations" means three or more. A delivery that awards `Island Explorer` only at exactly three should be marked as a misreading.
- Criterion 5: a user must be able to read what each badge requires, as text rather than only in an icon or tooltip that keyboard users cannot reach. Decide and state whether unearned badges and their conditions are shown.
- Criterion 6: build a trip that earns each badge, then remove or reset stops and confirm each badge disappears at the right moment.
- Criterion 7: confirm no badge data is written to `localStorage`. Badges should still appear after reload because the trip is restored.
- Announcing a newly earned badge through the existing status region is welcome but not required.
- `npm run verify` must pass.
