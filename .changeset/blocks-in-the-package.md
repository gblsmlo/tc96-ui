---
'@tc96/ui': minor
---

The Auth blocks and the blocks of a record are also in the package: `import { Login6 } from '@tc96/ui/web/blocks/auth'` and `import { RecordDialogTasks1 } from '@tc96/ui/web/blocks/records/record-dialog'`, with `record-group`, `record-preview`, `record-properties` and `record-single` beside it. They come with the package version and need no copy: your app writes only the wrapper with its data, texts and actions. From now on the names, props, labels and schema ids of these blocks are public API. `@tanstack/react-form` becomes a dependency of the package. `tc96 add` still installs them as source, and now also writes the index of `auth`.
