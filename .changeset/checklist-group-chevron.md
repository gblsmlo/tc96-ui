---
"@tc96/ui": minor
---

`ChecklistGroup` takes `chevron="start"` to draw its chevron before the title, as `RecordGroup` does, and its rows keep the gap of the rows of a record group (4px, 2px before).

`record-single-tasks-1` follows `record-single-legal-1`: the sub-tasks sit in the same column as "Now" and the activity, with the same spacing and the chevron before the title, and the activity counts only what is new, newest first and with no folded updates, with its filters, grouping and sort in the menu of its header. Pass `activities` filtered and sorted from `activityValue`; its schema also accepts e-mails (`kind: 'connector'`). `record-single-crm-1`, `record-single-contacts-1` and `record-single-contacts-2` draw the same activity.
