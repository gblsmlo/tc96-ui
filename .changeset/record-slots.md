---
"@tc96/ui": minor
---

The record schemas take custom rows: a `slot` field in `defineRecordGroup` and `slots` in `defineRecordDialog`, with the content in the `slots` prop. A dialog schema takes `sections`, titled groups on one screen. `RecordDialogForm` takes `values`, to fill fields while the person types, and `notice`, over the headline, and refuses changes while it saves; `titleAncestor` takes a trail of names. `RecordGroupView` takes a `count`, and its list items an `actionsName` and a `textTitle`. A `RecordPreviewView` group takes `count`, `footer`, `slots` and `onItemCheckedChange`.
