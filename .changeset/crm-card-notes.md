---
'@tc96/ui': minor
---

The kanban card of `Crm2` counts the notes of a lead where it counted its documents.

Change in your code:

- `relatedCounts` takes `note`, and no longer `document`. `createRelated` and `viewRelated` report `kind: 'note'`.
- The texts `createDocument`, `documents` and `viewDocuments` of `crm2Definition` are `createNote`, `notes` and `viewNotes`.
