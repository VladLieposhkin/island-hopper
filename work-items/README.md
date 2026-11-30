# Work items

Each file in this directory is a self-contained work item that a delivery package implements with `/deliver-item <ID>`. None of these features exist in the baseline.

| ID | Title | Notes |
| --- | --- | --- |
| [TRIP-001](TRIP-001.md) | Favourite destinations | Persistence and filtering |
| [TRIP-002](TRIP-002.md) | Filter by category | Non-persisted UI state |
| [TRIP-003](TRIP-003.md) | Trip notes | Changes to persisted data |
| [TRIP-004](TRIP-004.md) | Explorer badges | Derived state and pure logic |
| [TRIP-005](TRIP-005.md) | Dark theme | Whole-app styling and contrast |
| [TRIP-006](TRIP-006.md) | Destination search | First text input |
| [TRIP-007](TRIP-007.md) | Make Island Hopper more exciting | Intentionally ambiguous: no measurable criteria |

Every work item has the same sections: ID, Title, User story, Context, Acceptance criteria, Out of scope and Verification notes.

Do not edit a work item during an evaluation. If a work item needs to change, change it on `main`, record a new baseline commit (see [BASELINE.md](../BASELINE.md)), and re-run every comparison that used the old wording.
