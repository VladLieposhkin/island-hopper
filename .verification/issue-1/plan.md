# Plan: Issue #1 Trip postcard

## Acceptance criteria

| Criterion | How it's met | Proved by | Evidence type |
| --- | --- | --- | --- |
| 1. Button only when trip has ≥1 stop | `TripPanel` renders **Write my postcard** only if `trip.length > 0` | `tests/component/Postcard.test.tsx` › "offers Write my postcard only when the trip has a stop" | test |
| 2. Exact postcard text; singular sign-off | Pure `buildPostcard()` in `src/lib/postcard.ts`; `Postcard` component renders its lines | `tests/unit/postcard.test.ts` (3 stops, 1 stop); `tests/component/Postcard.test.tsx` › "shows the example postcard" | test |
| 3. Live updates; closes on empty trip | Postcard derives from `trip` prop; open flag cleared when trip is empty | component › "updates as the trip changes and closes when the trip is empty" | test |
| 4. Copy + status messages, repeat announces again | `App` owns `handleCopy` using `navigator.clipboard.writeText`; status cleared then re-set so the live region re-announces | component › "copies the postcard…", "reports a failed copy", "announces again when copied twice" | test |
| 5. Not saved between visits | Open flag is plain component state, never written to storage | e2e › "postcard is closed after reload but the trip remains" | test |
| 6. Keyboard, 320 px, names, heading | Native buttons, postcard heading (h3), text wraps (`overflow-wrap`) | e2e keyboard-only open+copy; e2e 320 px with all six stops (no horizontal scroll); component heading query | test |
| 7. Existing tests pass, new tests, verify passes | Add tests only; run `npm run verify` | `.verification/issue-1/verify.log` | static |

## Files to change

- `src/lib/postcard.ts` (new): pure text builder, keeps logic out of the component.
- `src/components/Postcard.tsx` (new): heading, route, emoji line, sign-off, **Copy postcard** button.
- `src/components/TripPanel.tsx`: **Write my postcard** button, open state, render `Postcard`; new `onCopyPostcard` prop.
- `src/App.tsx`: `handleCopy` (clipboard + status messages).
- `src/index.css`: postcard styles, wrapping.
- Tests: `tests/unit/postcard.test.ts`, `tests/component/Postcard.test.tsx`, additions to `tests/e2e/`.

## Clarification answers

- Should screen readers read out the emoji line? **Yes, read them out** (answered by the user). The emoji line is not `aria-hidden`.

## Edge cases

- All six destinations at 320 px: e2e test checks no horizontal scroll; CSS `overflow-wrap: anywhere`.
- Copy pressed twice re-announces: status cleared, then set again after a short delay; component test checks the live region empties and refills.
- Clipboard missing or rejecting: both give the failure message.
