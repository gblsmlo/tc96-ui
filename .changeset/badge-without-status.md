---
'@tc96/ui': minor
---

`Badge` has no status color anymore: `variant` lost `error`, `info`, `success` and `warning`. A status is a `StatusBadge`; a category or a tag takes `secondary` or `outline`. The `badgeVariant` of a `DataGrid` column and the `tone` of a `NavbarSwitcher` option lost the same values.

A `DataGrid` column takes `statusTypes` in its `meta`, a map from a cell value to a type of status: the cell draws a `StatusBadge`, which keeps its contrast on a selected row.

`TrendIndicator` lost `variant`: it is always a colored arrow and text, with no background.

The blocks draw every status with `StatusBadge`. In the dashboards, `record-activity-1` and `record-summary-1`, a badge `tone` is now a type of status (`run` or `plan` in place of `info`), and `priority` of `team-dashboard-1` is a text.
