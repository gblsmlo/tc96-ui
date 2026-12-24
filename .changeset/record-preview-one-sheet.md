---
"@tc96/ui": minor
---

`RecordPreview` is the one sheet, and `RecordPreviewView` builds it from a schema.

- `RecordPreviewFrame`, `RecordPreviewRegister` and `RecordPreviewDecisions` are gone. Pass `title ?? 'Record'` and `status` to `RecordPreview`, a loading `RecordGroup` as `children` while the record loads, a `fields` group for the register and the buttons in `footer`.
- `RecordPreviewStatus` has no `loading`; the `status` of `RecordPreviewView` still takes it. The `loading` text leaves the labels of both: no part showed it.
- The icon of a tab now also comes from the icon vocabulary, as the icon of a group does.
