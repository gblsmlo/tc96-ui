---
"@tc96/ui": minor
---

`record-single-crm-1`, `record-single-contacts-1` and `record-single-contacts-2` take `onTitleChange`, which makes the title a field, with its accessible name in the label `title` ("Title" by default). Without it the title is plain text, as before.

`record-single-contacts-2` takes `notes`, a rich text under the properties, in place of the plain `description`, like the other record pages. Without `onValueChange` the text is read-only.
