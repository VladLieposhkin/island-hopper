# Plan: issue #1 Trip postcard

| Criterion | How it's met | Proved by | Evidence type |
| --- | --- | --- | --- |
| 1 Button only with ≥1 stop | `TripPanel` renders **Write my postcard** only when `trip.length > 0` | tests/component/App.test.tsx "postcard: button appears only when the trip has a stop" | test |
| 2 Exact text, 1-stop sign-off | `buildPostcard(trip)` in `src/lib/postcard.ts`, rendered line by line | tests/unit/postcard.test.ts; component "postcard shows the example"; e2e | test |
| 3 Live update, closes when empty | Postcard derived from `trip` at render; open flag reset when trip is empty | component "postcard updates…" and "closes when trip becomes empty" | test |
| 4 Copy + status / failure | `App.handleCopy` writes to `navigator.clipboard`, sets status | component "copies…" and "reports a failed copy" | test |
| 5 Not persisted | Open flag is plain component state, never saved | e2e "postcard is closed after reload, trip remains" | test |
| 6 Keyboard / 320 px / names / heading | Real `<button>`s, `<h3>` heading, wrapping CSS (`overflow-wrap`) | e2e keyboard test, 320 px runtime evidence, component heading query | test + runtime |
| 7 verify passes | run `npm run verify` | verify.log | static |

## Files
- `src/lib/postcard.ts` (new): pure text builder.
- `src/components/TripPanel.tsx`: button, postcard, Copy button.
- `src/App.tsx`: `handleCopy` and the repeatable status message.
- `src/index.css`: postcard styles.
- tests: `tests/unit/postcard.test.ts`, `tests/component/App.test.tsx`, `tests/e2e/journey.spec.ts` (new tests only), `tests/evidence/issue-1.spec.ts`.

## Clarifications
- Should screen readers read the emoji line? **Yes, read it out** (answered by the user). So the emoji line is not `aria-hidden`.

## Edge cases
- All six stops at 320 px; long routes wrap: CSS `overflow-wrap: anywhere`; runtime screenshot at 320 px.
- Copy twice re-announces: status alternates a trailing non-breaking space so the live region text node changes; component test checks two presses.
