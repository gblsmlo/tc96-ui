---
"@tc96/ui": minor
---

The record schemas take every property kind of a contact and an amount. `defineRecordGroup` accepts `money` (in cents), `number`, `toggle`, `email` and `phone` fields, and `defineRecordDialog` and `defineRecordProperties` accept `email` and `phone`; each `email` or `phone` holds one value, a string or `null`. A `select` with `searchable`, in the schemas and in `SelectProperty`, opens its list with a search field. A group's `text` field with `multiline` shows the whole text under its label, and `RecordDialogForm` takes a `footerStart`. The entry form of `EmailProperty` and `PhoneProperty` no longer submits a form around the field, and hides "Add another" when it takes a single entry.
