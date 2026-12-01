# .verification

🧾 This is where your pack leaves its proof: one folder per issue, committed on the delivery branch with the change, so the evidence travels with the work.

Every pack must leave at least this ([required evidence](https://github.com/calum-tomeny-epam/apm-marketplace/blob/main/docs/improving-your-pack.md#required-the-evidence-every-pack-must-leave)):

```text
.verification/
  issue-1/
    report.md        Run details, and each acceptance criterion as Met, Not met or Not verified, with evidence
    ledger.md        A timeline of what the agent did, written as it went
    verify.log       The full output of the final npm run verify
    screenshots/     Runtime observations: the feature in the running app, at desktop size and 320 px wide
    video/           A recording of each walkthrough (npm run evidence writes both folders; see AGENTS.md)
    transcript.md    The saved agent session (/export in Claude Code)
    plan.md          Recommended: the plan, written before any code
    tasks.md         Recommended: the checklist, ticked off as you go
```

How each kind of evidence is produced in this repository is declared in [`AGENTS.md`](../AGENTS.md). Your pack can add more, such as `report.json` or accessibility scan results.

Whatever your pack writes here is a claim. Check it against the app and `npm run verify` before you trust it.

🔒 Everything here is public once you push it to your fork. Read `transcript.md` before you commit it: it holds the output of every command the agent ran, so remove any secrets, tokens or private paths.
