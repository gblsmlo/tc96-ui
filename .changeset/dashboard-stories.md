---
'@tc96/ui': minor
---

A dashboard is composed on six columns, and six dashboards left the catalog.

- `PageFrameGrid` and `PageFrameGridItem` lay the content of a `PageFrame` on six columns, such as `span={4}` beside `span={2}`. The last two columns never go below the width of the side panel.
- The stories `Dashboard1`, `Dashboard2` and `Dashboard3`, under `Blocks/Dashboards`, show a whole page with `AppShell`, a summary and widgets.
- `FinanceWidget19` has the header of `Calendar1`: the buttons that change the month, the month as the title and the total, then `filter` and the `actions` menu. `title` is no longer drawn: it names the card for a screen reader. A month with no bill keeps its days, and `transactions` marks what was spent besides the bills and adds it to the totals.

Change in your code:

- `tc96 add` no longer installs `agent-dashboard-1`, `crm-dashboard-1`, `fulfillment-dashboard-1`, `legal-dashboard-1`, `revenue-dashboard-1` and `team-dashboard-1`, and their texts, such as `crmDashboard1Labels`, left `@tc96/ui/locales/pt-BR/blocks/dashboards`. A copy you have keeps working once its texts are in the app.
