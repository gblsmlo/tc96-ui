---
'@tc96/ui': minor
---

`Widget` draws every state of a widget, so a block no longer has its own.

- `empty` also takes `{ title, description, kind }`, drawn as a `StateSurface`; `kind` is `empty` or `no-result`.
- `inlineState` draws the loading and error states in one row, for a widget with no room for a surface.
- While `pending`, only the title and the description show as they are: a skeleton covers `action` and the `actions` menu, which keep their state and take no click or focus.
- `CrmWidget5` to `CrmWidget7` show their error inside the card. `ProductivityWidget6` and `ProductivityWidget7` show loading, error and empty in one card in place of the grid.
