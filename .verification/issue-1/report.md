# Report: issue #1 🏝️ Trip postcard: send greetings from your island hop

https://github.com/VladLieposhkin/island-hopper/issues/1

| Criterion | Result | Evidence type | Evidence |
| --- | --- | --- | --- |
| 1 Button only with ≥1 stop | Met | test | tests/component/App.test.tsx "offers the button only when the trip has a stop"; verify.log: 48 tests passed |
| 2 Exact example text; 1-stop sign-off | Met | test | tests/unit/postcard.test.ts (example, singular); component "shows the example postcard line by line, with a heading", "uses the singular sign-off for one stop"; screenshots/postcard-desktop.png |
| 3 Live update; closes when empty | Met | test | component "updates when stops are added, reordered and removed, and closes when the trip is empty"; screenshots/reordered-desktop.png |
| 4 Copy + status / failure message | Met | test | component "copies the postcard text and announces it, again on a second press", "reports a failed copy"; e2e reads the real clipboard text |
| 5 Not saved; trip survives reload | Met | test | tests/e2e/journey.spec.ts "trip postcard › … closed after a reload" |
| 6 Keyboard, 320 px, names, heading | Met | test + runtime | e2e (keyboard-only Enter, scrollWidth ≤ 320 with 6 stops); component heading query; screenshots/six-stops-small-screen.png |
| 7 Existing tests pass, new tests, verify passes | Met | static | verify.log: lint clean, "Tests 48 passed (48)", "5 passed" e2e, exit 0 |

Clarification: emoji line is read by screen readers (user's answer), so it is not `aria-hidden`.

## Files changed
src/lib/postcard.ts (new), src/App.tsx, src/components/TripPanel.tsx, src/index.css, tests/unit/postcard.test.ts (new), tests/component/App.test.tsx, tests/e2e/journey.spec.ts, tests/evidence/issue-1.spec.ts (new), .verification/issue-1/*

## Commands
- `npm run verify > .verification/issue-1/verify.log 2>&1` (passed, first attempt)
- `npm run evidence -- tests/evidence/issue-1.spec.ts` (desktop and 320 px, passed)

## Not verified
- "Pressing Copy twice announces again" is tested as the status text changing (a trailing non-breaking space alternates); I did not test with a real screen reader.
- The evidence walkthrough accepts either copy message, because headless clipboard permission isn't granted there; the e2e test grants it and checks the copied text.
