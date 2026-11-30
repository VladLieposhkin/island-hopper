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
| **Runtime observation** | Screenshots of the feature in the running app, saved in `.verification/issue-<n>/screenshots/`. Capture them with Playwright against the production build (`npm run build`, then `npm run preview -- --port 4173`), and include a 320 px wide view when the issue mentions small screens. Stop the preview server afterwards. |
| **Static check** | Lint and type-check results. Both run inside `npm run verify`, so cite the relevant lines of `verify.log`. |

## Commands

| Command | What it does |
| --- | --- |
| `npm run verify` | Lint, type-check, unit and component tests, build, then browser tests. Fails on the first problem. Its full output is `verify.log`. |
| `npm run test` | Unit and component tests only (fast). |
| `npm run test:e2e` | Browser tests; builds and serves the app on port 4173 itself. |
| `npm run dev` | Development server on port 5173. |

## Gotchas

- `npm run test:e2e` needs port 4173 free, and always starts a fresh server. A leftover `preview` process makes it fail.
- Never delete, skip or weaken existing tests, and don't use `.only`.
- Evidence under `.verification/` is committed, even `.log` files (`.gitignore` makes an exception for it).
