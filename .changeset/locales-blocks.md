---
'@tc96/ui': minor
---

The blocks in Portuguese, with every text covered by a test.

- New entries `@tc96/ui/locales/pt-BR/blocks/<entry>`, one per entry of `web/blocks`, plus the blocks that `tc96 add` installs.
- `withTexts(source, texts)` in `@tc96/ui/core` applies them to a definition or a schema, by key and item id. Every other block takes them in `labels`.
- Blocks format with the tag of `LocaleProvider`; `locale` still wins.
- Widgets, record pages and record dialogs no longer keep English of their own over the provider: loading, error, notes, "View all" and the texts of the properties.
- The ancestor title of a record dialog is `texts.titleAncestor` of its schema, and the finance dialogs take the title and the button of an edit in `labels.edit`.
- A record dialog whose schema has no `texts.issues` shows a sentence for each error, and no longer its code (`required`).
- Gone: `recordDialogNoteDisplayLabels` and `resolveRecordDialogNoteDisplayLabels`. `RecordSingleLabels` has `notes` and `notesPlaceholder`.

See [The texts of the blocks](https://github.com/gblsmlo/tc96-ui/blob/main/docs/migrate-to-package.md#the-texts-of-the-blocks).
