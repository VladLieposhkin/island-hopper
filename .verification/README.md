# .verification

Delivery packages may write verification evidence here: command logs, test reports, screenshots and summaries.

Everything in this directory except this README is ignored by Git (see `.gitignore`). That keeps each evaluation's evidence on the machine where it was produced and stops one run's evidence from leaking into another branch.

Suggested layout, one folder per run:

```text
.verification/
  TRIP-001/
    2026-11-30T14-05-00Z/
      summary.md
      verify.log
      screenshots/
```

Reviewers: evidence here is a claim made by the package. Reproduce it with `npm run verify` and a manual check before relying on it. Run `git clean -fdx` before each new evaluation so no earlier evidence remains. See [docs/evaluation.md](../docs/evaluation.md).
