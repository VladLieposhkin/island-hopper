# Contributing to Island Hopper

Island Hopper is a shared baseline for comparing delivery packages. Any change to it changes the starting point for every evaluation, so there are two kinds of contribution, with different rules.

## 1. Delivering a work item (participants and packages)

This is the normal use of the repository.

- Work on a fresh branch from the recorded baseline, never on `main`. See [docs/evaluation.md](docs/evaluation.md).
- Implement only the assigned work item. Do not fix unrelated things on the same branch.
- Keep `npm run verify` passing. Do not delete, skip or weaken existing tests, lint rules or TypeScript settings to make it pass.
- Add tests that check observable behaviour through roles, accessible names and visible text, not component internals.
- Keep the stack the same: no backend, routing library, state-management library, CSS framework, component library, analytics or network calls.
- Report honestly. Say what you verified, how, and what you could not verify.
- Do not merge delivery branches into `main`.

## 2. Changing the baseline (maintainers)

Only change the baseline to fix a defect, clarify a work item or update dependencies, and do it before an evaluation round starts.

1. Open a pull request against `main` explaining why the change is needed.
2. Keep work-item features out of the baseline. [BASELINE.md](BASELINE.md) lists what must not exist.
3. Run `npm ci` and `npm run verify` locally and in CI.
4. After merging, record a new baseline tag and commit as described in [BASELINE.md](BASELINE.md).
5. Tell participants. Evaluations that started from an older baseline cannot be compared with ones from the new baseline.

## Code style

- TypeScript in strict mode. Plain CSS in `src/index.css`.
- Small, readable components and plain React state. Pure logic belongs in `src/lib/` with unit tests.
- Two-space indentation, LF line endings, UTF-8 (see `.editorconfig`).
- `npm run lint` must report no warnings.

## Tests

- Unit tests: `tests/unit/` (pure functions).
- Component tests: `tests/component/` (React Testing Library and `user-event`).
- End-to-end tests: `tests/e2e/` (Playwright against the production build).
- Tests must be deterministic and independent. Storage is cleared between tests. Do not use fixed sleeps; wait for observable state instead.
