# TRIP-005: Dark theme

| Field | Value |
| --- | --- |
| ID | TRIP-005 |
| Title | Dark theme |
| Type | Feature |

## User story

As an explorer planning in the evening, I want a dark theme so that the interface is comfortable to use.

## Context

- All styling is plain CSS in `src/index.css`. Colours are mostly defined as custom properties on `:root`, but some component rules use literal colour values that also need dark equivalents.
- The baseline sets `color-scheme: light` and has no `prefers-color-scheme` handling.
- There is currently no settings area. Where the theme control goes is the delivery's decision.

## Acceptance criteria

1. A user can choose light or dark theme.
2. The selected theme applies to the complete interface.
3. The selected theme persists after reload.
4. When no preference has been saved, the initial theme follows `prefers-color-scheme`.
5. The theme control exposes an accessible name and current state.
6. Focus indicators remain visible in both themes.
7. Text and interactive controls maintain at least WCAG AA contrast.

## Out of scope

- Additional themes
- Time-based automatic switching
- Synchronisation across devices

## Verification notes

- Criterion 2 includes the header, cards, trip panel, buttons in every state (including disabled and "is in My Trip"), the reset confirmation, the status text and the page background.
- Criterion 4: test with Playwright's `colorScheme` option or `page.emulateMedia({ colorScheme: 'dark' })`, with empty storage.
- Avoid a flash of the wrong theme on reload where practical, and state whether it was checked.
- Criterion 7: a claim of AA contrast needs evidence such as measured contrast ratios for the colour pairs used, or the output of an automated checker. "Looks fine" is not evidence. Normal text needs at least 4.5:1, large text 3:1, and non-text UI components and focus indicators 3:1.
- `npm run verify` must pass.
