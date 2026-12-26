---
"@tc96/ui": minor
---

`StatList` (with `StatListProps`, `StatListAlign`, `StatListVariant` and `WidgetStat`) is exported again: the figures of a widget, each above its label and marked `data-stat`. `align="center"` centers them and `variant="muted"` puts them in a filled box. `crm-widget-5` and `team-widget-1` draw their figures with it, `crm-widget-4` draws each stage on `Gauge`, and `finance-widget-7` draws the change with `TrendIndicator` (`labels.trend` names the direction).

`finance-widget-7`, `kpi-widget-1` and `revenue-widget-1` now mount `Widget`: each is a card titled by `labels.title`, and the range select of `revenue-widget-1` sits in the card header.

**Breaking:** `finance-widget-7` has no search field: `query`, `onQueryChange` and the labels `search` and `searchPlaceholder` are gone. It takes `statusFilter` and `onStatusFilterChange`, a status filter menu in the card header, with the labels `filter`, `activeFilters` and `clearFilters`.

**Breaking:** `finance-widget-8` left the catalog: one value with its change is a stat, not a widget. Build it as a `Widget` with `Amount` and `TrendIndicator`. Installed copies do not change.

**Breaking:** `Widget` sets no width: the 320px minimum (`min-w-80`) of a titled widget is gone, and the container decides how wide it is. `gamification-widget-3` and `-4` are now a `Widget` with no title, without their own minimum width; `gamification-widget-4` lost its pill border.
