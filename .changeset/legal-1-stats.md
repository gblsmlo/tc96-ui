---
"@tc96/ui": minor
---

The block `legal-1` takes `stats` and draws the total, the overdue deadlines, the publications and the hearings as cards above the list, in the header of a `PageFrame`. `statsPending`, `statsError` and `onStatsRetry` are their states, and `renderLink` builds the link of each name. The new filter `pending` (`overdue`, `publications`, `hearings`) shows the matters behind a number, and its link is marked as current.
