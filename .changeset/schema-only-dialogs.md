---
'@tc96/ui': minor
---

**Breaking:** `RecordDialogLeads1`, `RecordDialogContacts1`, `RecordDialogCampaigns1` to `RecordDialogCampaigns4` and `RecordPreview2` are gone from `@tc96/ui/web/blocks/records`, with their texts in `@tc96/ui/locales/pt-BR/blocks/records`. Each one was a schema on a pattern: pass the schema to `RecordDialogForm` or `RecordPreviewView` of `@tc96/ui/web`. `tc96 add` refuses them, and a copy you installed keeps working. The schemas to copy are in `packages/patterns/src/records/RECORD_GROUP_SCHEMAS.md`.
