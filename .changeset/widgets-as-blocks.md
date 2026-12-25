---
"@tc96/ui": minor
---

**Breaking:** the CRM, Finance, Gamification and Productivity widgets left `@tc96/ui` and are now blocks, installed with `tc96 add`: `crm-widget-1` to `-4`, `finance-widget-1` to `-6`, `gamification-widget-1` to `-6` and `productivity-widget-1` to `-5`. Their texts moved to `labels`, they take `pending`, `error` and `onRetry`, and each one is at least 320px wide. `AssetStatWidget`, `BalanceWidget` and `AssetList` stay. See [Widgets are blocks](https://github.com/gblsmlo/tc96-ui/blob/main/docs/migrate-to-package.md#13-widgets-are-blocks).

`WidgetFrame` is new: the card of a widget with its header and its loading, error and empty states. `WidgetActivityEntries` is exported too.
