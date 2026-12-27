---
"@tc96/ui": minor
---

`RecordGroupView` and `RecordPreviewView` bring the icons of the item actions `download`, `edit`, `pay` and `remove`, with no `icons` prop.

The blocks `record-group-1`, `record-group-2` and `record-group-3` left the catalog: use `RecordGroupView` with a schema. Their schemas are in `docs/RECORD_GROUP_SCHEMAS.md`, ready to copy. Installed copies do not change.

The "See more" button of `chat-init` blocks and of `settings-module-1` is `secondary`.

A badge of `RecordGroupView`, in a list item or a `badge` field, is a `StatusBadge` and takes `status` in place of `tone`. `RecordStatusBadge` left the package: use `StatusBadge`. The state of a connector in the activity and the logs of the Flow inspector use it too.

`StatusBadge` has a lighter background and a text with more contrast in every status but `default`, and `plan` takes the color of a task not started, `--muted-foreground`, in place of an outline.
