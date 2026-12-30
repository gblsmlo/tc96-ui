---
'@tc96/ui': minor
---

`defineRecordProperties` and `defineRecordDialog` take `multiple: true` in an `email` or a `phone`, which then holds a list, and `display: 'choices'` in a `select`, which shows its options as buttons. `RecordDialogForm` takes `onCreateOption`, by property id: a `searchable` select gets a command that creates an option from the searched text, and the form picks it. `count` of `RecordGroupView` takes a text. `RecordGroupSubgroup` and a section of a list schema take `collapsible: false`, which leaves them open with no chevron.

The new block `record-group-properties-1` is the properties of a record as a group with a title, with a schema per subject.

The grid of properties at the top of a record page has a block per subject, with the schema of that page: `record-properties-agents-1`, `-campaigns-1`, `-finance-1` and `-tasks-1` are new, and the properties of `-contacts-1`, `-leads-1` and `-legal-1` changed (`docs/migrate-to-package.md`).

In `defineRecordProperties`, `copyable` also works in an `email` and in a `phone`, `link: true` ends a `text` with a button that opens the address, and `hideEmpty: true` leaves an empty property out of `RecordProperties`. The text labels of the properties have `open`. The count of tags is in lower case and never truncates. The vocabulary has eight more property names: `company`, `email`, `end`, `phone`, `source`, `taxId`, `team` and `updatedAt`; an app that writes its own `VocabularyLabels` adds them.

The new blocks `record-group-schedule-1`, `record-group-info-1`, `record-group-files-1`, `record-group-contact-1` and `record-group-associations-1` are the schedule of a record, its data (ID, dates and who created it), its documents, its contact and its associations: contacts, tasks and appointments. The group `associations` takes the place of `contact` and `related` in `record-single-crm-1` and of `people` in `record-single-contacts-2`. In the record pages, the icons of the contact and of the people have no frame.

The blocks `record-dialog-leads-1`, `-contacts-1`, `-finance-8` and `-finance-9` are built from a schema, so their props changed: `docs/migrate-to-package.md` has the new names. Installed copies do not change.

The record previews and the record pages share one schema per group. In the group of the record, `createdBy` is a person: pass its id in the value and the people in the options. In the group of a lawsuit, `claimAmount` is money in cents, `instance` is a choice and `jurisdiction` left it.

In the Storybook, the blocks of a record are on five pages: Record Group, Record Properties, Record Preview, Record Dialog and Record Single.
