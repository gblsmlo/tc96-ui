---
"@tc96/ui": minor
---

**Breaking:** the widgets have one way to do each thing.

- `periods`, `period`, `onPeriodChange` and `periodLabel` are gone from `PipelineWidget`, `BalanceWidget`, `BudgetWidget`, `CashFlowWidget`, `MarketShareWidget` and `TaskProgressWidget`. Pass a `WidgetPeriodToggle` in `action`, which all six now take: `action={<WidgetPeriodToggle options={periods} value={period} onValueChange={setPeriod} />}`.
- `TransactionsWidget` takes `expand`, like the other widgets, in place of `visibleCount`, `maxHeight`, `expanded`, `defaultExpanded`, `onExpandedChange`, `expandLabel` and `collapseLabel`. `data-expanded` moved from the card to the list.
- `locale` is gone from `BudgetWidget` and `InvoiceStatusWidget`; use the `locale` of `format`.
- `closeLabel` of `Deal` and `DealListItem` is now `meta`.
- `trendDirection`, `transactionKind`, `orderQuests`, `whatsappHref`, `defaultVisibleCount`, `defaultExpandMaxHeight` and the type `RiskScoreStat` (use `WidgetStat`) are no longer exported.

`onCopy` of `UpcomingEventWidget` now runs only after the link is copied.
