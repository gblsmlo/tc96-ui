---
"@tc96/ui": minor
---

New charts: `LineChart`, `AreaChart`, `BarChart`, `ComboChart`, `CategoryBarChart`, `DonutChart`, `Sparkline` and `ChartLegend`, beside `ScatterChart`. They take the app's own rows with accessors, and names and formats come from props.

`BalanceWidget`, `CashFlowWidget` and `TaskProgressWidget` draw with them, so their charts now receive keyboard focus and the arrow keys read the values. Recharts is no longer a dependency.
