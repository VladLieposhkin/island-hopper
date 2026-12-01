# AGENTS.md

Project context for coding agents working in Island Hopper. Delivery packs read this file to learn **how** to produce evidence in this repository; the evidence contract itself (what every acceptance criterion needs) is the same for every project and lives in [apm-marketplace](https://github.com/calum-tomeny-epam/apm-marketplace/blob/main/docs/improving-your-pack.md).

## The project

- A small React 19 + TypeScript app, built with Vite. No backend, no network requests.
- Trip state lives in `src/App.tsx`; UI pieces in `src/components/`; pure trip logic and `localStorage` in `src/lib/`; destination data in `src/data/destinations.ts`; all styles in `src/index.css`.
- Keep the existing accessibility baseline: visible focus, buttons with clear accessible names, status messages in the `role="status"` live region, usable at 320 px wide.
- Don't add runtime dependencies without asking.

## Evidence adapter

Packs and scripts read this block. Keep the keys; change the values only if the project changes.

```yaml evidence-adapter
stack: frontend
setup: npm ci && npx playwright install chromium
verify: npm run verify
runtime_evidence: screenshots/
```

| Evidence type | How to produce it here |
| --- | --- |
| **Test** | Unit tests in `tests/unit/` and component tests in `tests/component/` (Vitest and React Testing Library, run by `npm run test`). Browser tests in `tests/e2e/` (Playwright, run by `npm run test:e2e`). Query by role and accessible name, as the existing tests do. |
| **Runtime observation** | Screenshots and a video of the feature in the running app. Copy `tests/evidence/example.spec.ts` to `tests/evidence/issue-<n>.spec.ts`, walk through the feature there, and call `shot('<name>')` at each moment worth showing. Optionally, `caption('<text>')` labels what the next moments prove (it appears in the video and screenshots), and `highlight(locator)` outlines the element being proved. Then run `npm run evidence -- tests/evidence/issue-<n>.spec.ts`. It builds and serves the production app, runs the walkthrough at desktop size and 320 px wide, saves the screenshots to `.verification/issue-<n>/screenshots/` and a video of each run to `.verification/issue-<n>/video/`, and stops the server. Commit the walkthrough with the evidence. |
| **Static check** | Lint and type-check results. Both run inside `npm run verify`, so cite the relevant lines of `verify.log`. |

## Commands

| Command | What it does |
| --- | --- |
| `npm run verify` | Lint, type-check, unit and component tests, build, then browser tests. Fails on the first problem. Its full output is `verify.log`. |
| `npm run test` | Unit and component tests only (fast). |
| `npm run test:e2e` | Browser tests; builds and serves the app on port 4173 itself. |
| `npm run evidence -- tests/evidence/issue-<n>.spec.ts` | Runtime evidence: screenshots and video of a walkthrough, at desktop size and 320 px wide. Not part of `verify`. |
| `npm run dev` | Development server on port 5173. |

## Gotchas

- `npm run test:e2e` and `npm run evidence` need port 4173 free, and always start a fresh server. A leftover `preview` process makes them fail.
- Walkthroughs in `tests/evidence/` record evidence; they aren't tests. Keep assertions in them only to wait for the right moment, and put the real tests in `tests/unit/`, `tests/component/` or `tests/e2e/`.
- Never delete, skip or weaken existing tests, and don't use `.only`.
- Evidence under `.verification/` is committed, even `.log` files (`.gitignore` makes an exception for it).
