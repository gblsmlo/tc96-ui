import { defineRecordDialog } from '@tc96/patterns/records/record-dialog/core'

export const weblinkRecordDialogSchema = defineRecordDialog({
  key: 'weblinks',
  properties: [],
  defaults: [],
  texts: {
    titleAncestor: 'Documents',
    discardCancel: 'Keep editing',
    discardConfirm: 'Discard',
    discardDescription: 'What you wrote will be lost.',
    discardTitle: 'Discard the weblink?',
    cancel: 'Cancel',
    close: 'Close',
    emptyValue: 'No {property}',
    description: 'Paste the address of a page to keep it in the documents.',
    saveFailed: 'Could not save the weblink.',
    submit: 'Save weblink',
    submitting: 'Saving',
    title: 'New weblink',
  },
})

export type WeblinkRecordDialogSchema = typeof weblinkRecordDialogSchema
