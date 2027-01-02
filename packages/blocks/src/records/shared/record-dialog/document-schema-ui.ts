import { defineRecordDialog } from '@tc96/patterns/records/record-dialog/core'
import { recordDialogDocumentUntitled } from './document-labels'

export const documentRecordDialogSchema = defineRecordDialog({
  key: 'documents',
  headline: {
    title: {
      label: 'Document title',
      placeholder: recordDialogDocumentUntitled,
    },
  },
  properties: [],
  defaults: [],
  texts: {
    titleAncestor: 'Documents',
    discardCancel: 'Keep editing',
    discardConfirm: 'Discard',
    discardDescription: 'What you wrote will be lost.',
    discardTitle: 'Discard the document?',
    cancel: 'Cancel',
    close: 'Close',
    emptyValue: 'No {property}',
    saveFailed: 'Could not save the document.',
    submit: 'Create document',
    submitting: 'Saving',
    title: 'New document',
  },
})

export type DocumentRecordDialogSchema = typeof documentRecordDialogSchema
