---
'@tc96/ui': minor
---

**Breaking:** the seven `record-group-*` blocks, such as `RecordGroupInfo1`, and the ten `record-properties-*` blocks, such as `RecordPropertiesTasks1`, are gone, with the entries `@tc96/ui/web/blocks/records/record-group`, `@tc96/ui/web/blocks/records/record-properties` and their texts in `@tc96/ui/locales/pt-BR/blocks/records`. Each one was a schema on a pattern: pass the schema to `RecordGroupView` or `RecordProperties` of `@tc96/ui/web`. `tc96 add` refuses them, and a copy you installed keeps working. The schemas to copy are in `packages/patterns/src/records/RECORD_GROUP_SCHEMAS.md`. The files of the registry no longer have `title`, `description` and `categories`.
