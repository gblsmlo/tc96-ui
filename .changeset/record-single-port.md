---
'@tc96/ui': minor
---

An app no longer listens to the page around a record to save its text or to copy a masked value.

- `RichTextEditor` has `onFocusChange`, called when the focus enters the editor and when it leaves, with its toolbars and menus counted as inside. The record pages take it in `notes`.
- `RecordProperties`, `RecordPropertyValue` and `TextProperty` have `copyText`, which gives the copy button the whole text of a value that is masked on screen, at once or as a promise. The record pages take it as `propertyCopyText`.
