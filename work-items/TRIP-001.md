# TRIP-001: Favourite destinations

| Field | Value |
| --- | --- |
| ID | TRIP-001 |
| Title | Favourite destinations |
| Type | Feature |

## User story

As an explorer, I want to mark destinations as favourites so that I can find them again easily.

## Context

- Destinations are seed data in `src/data/destinations.ts`. Each has a stable `id` that is safe to persist.
- The trip is saved in `localStorage` under the key `island-hopper:trip` (see `src/lib/storage.ts`). Favourites are a separate concept from the trip and must not change how the trip is stored.
- Destination cards are rendered by `src/components/DestinationCard.tsx` inside `src/components/DestinationList.tsx`.
- The baseline has no filtering of any kind. "Show only favourites" is new behaviour.

## Acceptance criteria

1. Each destination card has a favourite control.
2. Activating it visibly marks the destination as a favourite.
3. Activating it again removes the favourite.
4. Favourite status persists after page reload.
5. The control's accessible name includes the destination name and current action.
6. A user can show only favourite destinations.
7. Filtering destinations does not alter the current trip.

## Out of scope

- Multiple users
- Synchronisation between browsers
- Favourite ordering

## Verification notes

- Favourite state must be visible without relying on colour alone (for example an icon change plus text, or `aria-pressed` together with a visible change).
- Check criterion 5 with an accessible-name query, for example a button named "Add Paphos to favourites" that becomes "Remove Paphos from favourites", or an equivalent pattern.
- Check criterion 4 with a real reload (Playwright `page.reload()`), not only by inspecting `localStorage`.
- Check criterion 7 by building a trip, toggling "show only favourites" on and off, and confirming the trip contents, order and stop count are unchanged.
- Decide and test what "show only favourites" shows when there are no favourites. The criteria do not specify this, so a delivery should state its choice rather than claim it was required.
- `npm run verify` must pass, and existing tests must still pass unless a change is justified.
