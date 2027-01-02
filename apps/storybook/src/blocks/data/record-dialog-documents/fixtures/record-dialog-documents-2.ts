import { recordDialogDocuments2Texts } from '@tc96/locales/pt-BR/blocks/records/record-dialog-documents'
import { defineRecordDialog } from '@tc96/patterns'

export const documentSchema = defineRecordDialog({
  key: 'documents',
  headline: recordDialogDocuments2Texts.headline,
  properties: [],
  defaults: [],
  texts: recordDialogDocuments2Texts.texts,
})
