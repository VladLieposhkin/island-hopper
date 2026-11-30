# Island Hopper

> Build a little Cyprus adventure.

Island Hopper is a small single-page app for planning a trip around Cyprus. You pick destinations, put them in order and keep the trip between visits. It is built with React, TypeScript and Vite, and runs entirely in the browser with no backend and no network access.

## Why this repository exists

Island Hopper is the **target application** for an EPAM Cyprus AI-development exercise. Participants contribute delivery packages to a separate Agent Package Manager (APM) marketplace repository, `apm-marketplace`. Each package provides a `/deliver-item` skill that takes a work item ID and implements it.

To evaluate a package, a reviewer:

1. Installs the package into a clean copy of this repository.
2. Runs its `/deliver-item` skill with a work item ID, for example `/deliver-item TRIP-001`.
3. Lets the skill implement the feature.
4. Reviews the implementation, the tests and the verification evidence.

This repository is the stable, shared baseline that makes those comparisons fair. It contains the app, the work items, the tests and these instructions. It does **not** contain any delivery package.

## Prerequisites

- Node.js **26.13.1** (the current LTS release, recorded in `.nvmrc` and `package.json`). With nvm: `nvm install && nvm use`.
- npm (the version bundled with that Node.js release).
- Git.
- For end-to-end tests: Playwright's Chromium browser, installed once with `npx playwright install chromium`. On Linux CI machines use `npx playwright install --with-deps chromium`.
- To install delivery packages: the [APM CLI](https://microsoft.github.io/apm/) and an AI coding agent that APM supports, such as Claude Code.

After `npm ci` and the Playwright browser download, everything works offline.

## Getting started

```sh
npm ci
npx playwright install chromium
npm run dev
```

Then open <http://localhost:5173>.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite development server on port 5173. |
| `npm run lint` | Run ESLint with zero warnings allowed. |
| `npm run typecheck` | Type-check the app, tests and configuration with `tsc -b`. |
| `npm run test` | Run unit and component tests (Vitest and React Testing Library). |
| `npm run test:e2e` | Build the production bundle, serve it on port 4173 and run the Playwright tests. |
| `npm run build` | Build the production bundle into `dist/`. |
| `npm run preview` | Serve the production bundle on port 4173. |
| `npm run verify` | Run lint, typecheck, tests, build and e2e tests in order. Stops and fails at the first failure. |

## Baseline functionality

A user can:

1. See six destination cards: Nicosia (City), Larnaca (Coast), Limassol (Coast), Paphos (History), Troodos (Mountains) and Ayia Napa (Coast).
2. Add a destination to **My Trip**. A destination can be in the trip only once.
3. Remove a destination from My Trip.
4. Reorder stops with **Move up** and **Move down** buttons.
5. See how many stops are selected.
6. Reset the trip after confirming.
7. Reload the page and keep the trip. It is saved in `localStorage` under `island-hopper:trip`.

The app works with a keyboard and at a 320 CSS pixel viewport width. It announces changes through a status live region. [BASELINE.md](BASELINE.md) lists exactly what does and does not exist.

### Project layout

```text
src/
  App.tsx                     Trip state, persistence and status messages
  components/                 Header, DestinationList, DestinationCard, TripPanel, ResetConfirmation
  data/destinations.ts        Seed data for the six destinations
  lib/trip.ts                 Pure trip functions (add, remove, move, sanitise)
  lib/storage.ts              localStorage load and save
  index.css                   All styles (plain CSS)
tests/
  unit/                       Tests for the pure utilities
  component/                  React Testing Library tests of user behaviour
  e2e/                        Playwright tests against the production build
work-items/                   The work items that packages implement
docs/evaluation.md            How reviewers compare packages
.verification/                Where packages may write evidence (ignored by Git)
```

## Work items

| ID | Title |
| --- | --- |
| [TRIP-001](work-items/TRIP-001.md) | Favourite destinations |
| [TRIP-002](work-items/TRIP-002.md) | Filter by category |
| [TRIP-003](work-items/TRIP-003.md) | Trip notes |
| [TRIP-004](work-items/TRIP-004.md) | Explorer badges |
| [TRIP-005](work-items/TRIP-005.md) | Dark theme |
| [TRIP-006](work-items/TRIP-006.md) | Destination search |
| [TRIP-007](work-items/TRIP-007.md) | Make Island Hopper more exciting (intentionally ambiguous) |

## Installing a participant package from `apm-marketplace`

These commands match the APM CLI **0.36.1** help output and the official docs at <https://microsoft.github.io/apm/> (pages "Installing from marketplaces" and the `install`, `marketplace` and `uninstall` CLI references), checked on 30 November 2026.

> **Requires validation.** The `apm-marketplace` repository was not available when this README was written, so the commands below have **not** been run against it. Replace `<owner>` with the GitHub organisation or user that hosts `apm-marketplace`, and `<package>` with the participant's package name as it appears in the marketplace. Run them once on a scratch branch and correct this section if anything differs.

1. Register the marketplace once per machine. Pin it to a tag or commit so every evaluation uses the same catalogue:

   ```sh
   apm marketplace add <owner>/apm-marketplace#<ref> --name apm-marketplace
   ```

2. List the packages it offers:

   ```sh
   apm marketplace browse apm-marketplace
   ```

3. On your evaluation branch, install one package for Claude Code:

   ```sh
   apm install <package>@apm-marketplace --target claude
   ```

   `--target` takes other values for other agents (for example `copilot`, `cursor` or `codex`). Use the same target for every package you compare. The docs show `<package>@<marketplace>` and `--target` separately; their combination is accepted by the 0.36.1 CLI help but has not been run here.

4. APM writes `apm.yml`, `apm.lock.yaml` and agent files such as `.claude/` or `.agents/`, and downloads packages into `apm_modules/` (ignored by Git). Commit the installation on its own before invoking the skill, so the delivery can be reviewed as a separate diff:

   ```sh
   git add -A
   git commit -m "chore: install <package> from apm-marketplace"
   ```

To remove a package: `apm uninstall <package>@apm-marketplace`. For comparisons, resetting to the baseline (below) is more reliable than uninstalling.

## Invoking `/deliver-item`

Start a new session of your AI coding agent in the repository root, for example by running `claude` for Claude Code, and run:

```text
/deliver-item TRIP-001
```

The skill should read `work-items/TRIP-001.md`, implement it, add or update tests, run verification and report back. Answer its questions, but do not write code for it. Record any help you give. See [docs/evaluation.md](docs/evaluation.md).

## Resetting for a fair comparison

Every package must start from the same recorded baseline (see [BASELINE.md](BASELINE.md)) with nothing left from a previous run.

> **Warning:** `git reset --hard` and `git clean -fdx` permanently delete uncommitted changes and every ignored file, including `node_modules/`, `dist/`, `apm_modules/` and `.verification/` evidence. Save anything you need first.

```sh
git switch --discard-changes main
git reset --hard
git clean -fdx
git switch -c eval/<package>/TRIP-001 baseline-v1
npm ci
npx playwright install chromium
npm run verify
```

`baseline-v1` is the tag described in [BASELINE.md](BASELINE.md). Use the recorded commit hash if the tag has not been created.

Also clear browser site data for `localhost:5173` and `localhost:4173`, or use a private window, before checking the app by hand. Automated tests always start with empty storage.

## Running complete verification

```sh
npm run verify
```

This runs, in order: `lint`, `typecheck`, `test`, `build` and `test:e2e`. Any failure stops the run with a non-zero exit code. The same command runs in GitHub Actions (`.github/workflows/ci.yml`), which uploads the Playwright report and traces only when a step fails.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Changes to the baseline affect every evaluation, so keep them rare and deliberate.

## Licence

[MIT](LICENSE)
