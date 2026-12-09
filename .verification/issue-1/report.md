# Report: Issue #1 – 🏝️ Trip postcard: send greetings from your island hop

https://github.com/VladLieposhkin/island-hopper/issues/1

Clarification: screen readers read out the emoji line (answered by the user); it is not `aria-hidden`.

| Criterion | Result | Evidence type | Evidence |
| --- | --- | --- | --- |
| 1. Button only with ≥1 stop | Met | test | `tests/component/Postcard.test.tsx` › "offers Write my postcard only when the trip has a stop" |
| 2. Exact example text; "1 stop, 0 regrets." | Met | test | `tests/unit/postcard.test.ts` (example, singular); component › "shows the example postcard line by line, with a heading", "uses the singular sign-off for one stop" |
| 3. Live updates; closes on empty trip | Met | test | component › "updates as the trip changes and closes when the trip is empty" |
| 4. Copy, status messages, failure, repeat announce | Met | test | component › "copies the postcard text and announces it", "says so when copying fails", "announces the message again when copied twice"; e2e › "a keyboard alone can open and copy the postcard" reads the real clipboard |
| 5. Closed after reload, trip kept | Met | test | `tests/e2e/postcard.spec.ts` › "the postcard is closed after a reload but the trip is still there"; component › "does not store the postcard" |
| 6. Keyboard, 320 px, names, heading | Met | test | e2e › "a keyboard alone can open and copy the postcard"; e2e › "a six-stop postcard fits and can be copied" (320 px, no horizontal scroll); component heading query |
| 7. Existing tests pass, new tests, verify passes | Met | static | `verify.log`: "Tests  50 passed (50)" (line 22), "7 passed" e2e (line 55); lint, type-check and build ran in the same passing run (exit 0) |

## Files changed

- `src/lib/postcard.ts` (new), `src/components/Postcard.tsx` (new)
- `src/components/TripPanel.tsx`, `src/App.tsx`, `src/index.css`
- `tests/unit/postcard.test.ts`, `tests/component/Postcard.test.tsx`, `tests/e2e/postcard.spec.ts` (new)
- `.verification/issue-1/` (plan, tasks, verify log, report)

## Commands run

- `gh issue view 1`, `npm run verify` (baseline, passed before changes)
- `npx vitest run`, `npx tsc -b`, `npm run lint`
- `npm run verify > .verification/issue-1/verify.log 2>&1` (passed)

## Not verified

- No screenshots or video (runtime evidence) were produced; criteria are covered by automated tests. Chromium only; no real-screen-reader check of the emoji line or live-region announcements (the repeat announcement is tested by observing the live region empty and refill, not with assistive technology).
- The "Copy twice" behaviour relies on clearing the status for 100 ms before re-setting it.
