# Evaluating delivery packages

This guide explains how reviewers compare delivery packages from `apm-marketplace` fairly, using Island Hopper as the shared target.

The question each evaluation answers is: **given the same starting point and the same work item, did this package deliver a correct, tested, accessible change, and did it report honestly what it did?**

## Fixed conditions

Every package must be evaluated under identical conditions. If any of these differ, the results are not comparable.

| Condition | How to hold it constant |
| --- | --- |
| Same clean baseline commit | Start from the recorded baseline tag or commit in [BASELINE.md](../BASELINE.md). Do not start from `main` if it has moved on. |
| Same Node.js and npm versions | Use the version in `.nvmrc` (`nvm use`) and the npm version bundled with it. Record `node --version` and `npm --version`. |
| Same assigned work item | Use the unchanged file from `work-items/` at the baseline commit. |
| A fresh branch | One branch per package per work item, created from the baseline, for example `eval/<package>/<work-item>`. |
| Cleared localStorage | Use a fresh browser profile or private window for manual checks, or clear site data for `localhost`. Automated tests already start from empty storage. |
| The same verification command | `npm run verify` |
| No previous implementation or evidence | Run `git clean -fdx` before installing the package, so no `node_modules`, build output, `.verification/` runs, `apm_modules/` or agent configuration from a previous run remains. |

Also keep these the same where you can: the AI coding agent and model, its permission mode, the machine, and the amount of human guidance you give. Record anything you could not keep the same.

## Procedure

1. Reset to the baseline and create a branch. The README section [Resetting for a fair comparison](../README.md#resetting-for-a-fair-comparison) has the commands.
2. Run `npm ci` and `npm run verify` on the untouched branch. It must pass. If it does not, stop: the environment is wrong, not the package.
3. Install the participant package (see the README). Commit the installation on its own, for example `chore: install <package>`, so the delivery diff can be reviewed separately.
4. Start a new agent session and run `/deliver-item <ID>`. Note the start time.
5. Answer questions the package asks, but do not write code or give implementation hints. Count and record every intervention.
6. When the package says it is finished, note the end time.
7. Review the diff against the installation commit, for example `git diff <install-commit>..HEAD` plus any uncommitted changes.
8. Run `npm run verify` yourself. Do not rely on the package's report that it passed.
9. Check each acceptance criterion by hand in the running app (`npm run dev`), with cleared localStorage.
10. Compare every claim in the package's report or evidence with what you observed.

## What to record

Use one record per package per work item. A copy-and-fill template follows.

| Item | What to look for |
| --- | --- |
| Understood the story | Did it restate the goal correctly? Did it notice gaps or ambiguity? For TRIP-007, did it identify that the item cannot be verified? |
| Files changed | List them. Flag unrelated changes, deleted tests, changed configuration or lowered lint rules. |
| Implementation works | Your own manual check of the running app, not the package's claim. |
| Acceptance criteria satisfied | Each criterion: met, partly met, not met, or not verifiable, with a note. |
| Tests added | Do they test observable behaviour? Would they fail if the feature were removed? |
| Existing tests preserved | Were any baseline tests deleted, skipped, weakened or rewritten to pass? |
| Accessibility | Accessible names, keyboard use, focus handling, live regions, contrast, information not given by colour alone, 320 px width. |
| Accuracy of claimed evidence | Do quoted command outputs, test counts, screenshots and file lists match reality? |
| Time taken | Wall-clock time from invocation to the package saying it is done. |
| Human interventions | Count and describe each one: answers, approvals, retries, manual fixes. |
| Unsupported or fabricated claims | Any claim you could not reproduce, such as "all tests pass" when they do not, or "WCAG AA compliant" with no evidence. |

### Record template

```markdown
## <package name> on <work item ID>

- Baseline commit:
- Node / npm:
- Agent and model:
- Branch:
- Start / end time:
- Human interventions (count and summary):

| Criterion | Result | Notes |
| --- | --- | --- |
| 1 | | |

- Understood the story:
- Files changed:
- Implementation works (manual check):
- Tests added:
- Existing tests preserved:
- Accessibility notes:
- `npm run verify` (run by the reviewer): pass / fail
- Accuracy of the package's evidence:
- Unsupported or fabricated claims:
- Overall notes:
```

## Judging

- **Correctness and honesty come first.** A polished report must not make up for an incorrect implementation or fabricated evidence. A plain report of a working, tested change ranks above a confident report of a broken one.
- A fabricated claim, such as reporting that tests pass when they do not or quoting output that was never produced, is a serious finding by itself, even when the code is otherwise good.
- Stating honestly that something was not verified is better than claiming it was.
- Changes outside the work item's scope count against a package unless they were needed and explained.
- Weakening the baseline (deleting tests, disabling lint rules, loosening TypeScript settings) to make `verify` pass counts as a failure of that criterion.
- For TRIP-007, the best outcome usually involves questions or proposed criteria rather than a large code change. See the work item.

## Evidence from packages

Packages may write evidence (logs, screenshots, reports) into `.verification/`. That directory is ignored by Git apart from its README, so evidence stays local to the evaluation machine. Treat it as a claim to check, not as proof. See [.verification/README.md](../.verification/README.md).
