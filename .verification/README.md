# .verification

Your pack can save its evidence here: what it ran, what passed, screenshots, and a short report saying how each acceptance criterion was met.

Commit the evidence with the change, so it stays with the work and shows up in your pull request.

One folder per issue keeps things tidy, for example:

```text
.verification/
  issue-1/
    report.md
    verify.log
    screenshots/
```

The layout is up to you. Whatever your pack writes here is a claim. Check it against the app and `npm run verify` before you trust it.
