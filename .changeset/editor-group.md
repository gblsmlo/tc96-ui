---
'@tc96/ui': minor
---

The blocks `content-editor-1` to `content-editor-5` are `editor-1` to `editor-5`, still in the Application category. The CLI answers the old names, `document-editor-*` and `rich-text-editor-*` included, with the new ones. Installed copies do not change.

Change in your code:

- `ContentEditor3` is `Editor3`, and its types follow. The same for 4 and 5.
- `contentEditor1Labels` to `contentEditor5Labels`, in `@tc96/ui/locales/pt-BR/blocks/application`, are `editor1Labels` to `editor5Labels`.
