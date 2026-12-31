---
'@tc96/ui': minor
---

`CrmWidget4` shows the total it receives, and four widgets are now only stories.

Change in your code:

- `tc96 add` no longer installs `campaign-widget-1`, `campaign-widget-2`, `delivery-widget-1` and `delivery-widget-2`. A copy you have keeps working; the migration guide says what to compose instead.
- `CrmWidget4` needs `total`, the amount of the whole funnel: it no longer adds up the stages. The share of each stage, which only a screen reader heard, is gone.

Also:

- `Amount` takes `density`, which draws it as the main value of a widget.
- `CrmWidget5` to `CrmWidget8` format money in the language of `LocaleProvider`. `locale` still wins.
- `email` in the labels of `CrmWidget2` and `CrmWidget8`, and `clearFilters` in the ones of `CrmWidget8`, are optional: the provider has them.
