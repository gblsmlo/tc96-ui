---
'@tc96/ui': minor
---

The calendar and document collections and the first screens of a chat app are also in the package: `Calendar1`, `Documents1` and `Documents2` in `@tc96/ui/web/blocks/data`, and `ChatInit1` to `ChatInit6` in `@tc96/ui/web/blocks/ai-agents/chat-init`. `tc96 add` still installs them as source, and now also writes both indexes.

`ChatInit6` takes `deadlinesHref`: the alert then links to that page instead of opening the list. The `createdAt` of an activity of `ChatInit5` and `ChatInit6` is optional; without it the row has no time. `RecordDialogDocuments1` and `RecordDialogDocuments2` take `editorLabels`, the texts of the toolbar and of the menus of the editor, which were only in English.
