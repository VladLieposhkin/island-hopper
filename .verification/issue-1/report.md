# Issue #1: 🏝️ Trip postcard: send greetings from your island hop

https://github.com/VladLieposhkin/island-hopper/issues/1

| # | Criterion | Result | Evidence type | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Button only when trip has a stop | Met | test | `tests/component/App.test.tsx` › Trip postcard › offers the postcard only when the trip has a stop |
| 2 | Exact example postcard; singular sign-off | Met | test | `tests/unit/postcard.test.ts` (example, singular); `App.test.tsx` › writes the example postcard line by line, › uses the singular sign-off |
| 3 | Live updates; closes when trip empty | Met | test | `App.test.tsx` › updates as the trip changes and closes when the trip is empty |
| 4 | Copy + "Postcard copied." / failure message | Met | test | `App.test.tsx` › copies the postcard text and announces it, › says so when copying fails; `tests/e2e/journey.spec.ts` keyboard test reads the real clipboard |
| 5 | Closed after reload, trip kept | Met | test | `App.test.tsx` › starts closed after a reload and keeps the trip (re-render in jsdom; postcard open state is plain component state, never written to storage) |
| 6 | Keyboard only / 320 px; accessible names; heading | Met | test | `journey.spec.ts` › postcard can be opened and copied with the keyboard only; › a six-stop postcard does not overflow (320 px); heading found by role in both |
| 7 | Existing tests pass, new tests, verify passes | Met | static | `verify.log`: 50 unit/component tests passed, 6 e2e passed, lint and build clean |

Edge cases: six-stop route at 320 px (e2e, no horizontal scroll); Copy pressed twice re-announces (component test: status is cleared then re-set, observed via MutationObserver).

## Files changed
- `src/lib/postcard.ts` (new), `src/components/TripPanel.tsx`, `src/App.tsx`, `src/index.css`
- `tests/unit/postcard.test.ts` (new), `tests/component/App.test.tsx`, `tests/e2e/journey.spec.ts`

## Commands run
- `npm run test`, `npm run verify > .verification/issue-1/verify.log 2>&1` (final run exit 0; an earlier run failed lint on setState-in-effect and was fixed)

## Not verified / open
- Criterion 5 was not checked with a real browser reload (no e2e reload test for the postcard); reasoning above.
- No runtime screenshots/video were produced (`npm run evidence` not run).
- **[NEEDS CLARIFICATION]** in the issue (should screen readers read the emoji line?) is unresolved. I left the emoji line readable by screen readers; adding `aria-hidden` is a one-line change.
