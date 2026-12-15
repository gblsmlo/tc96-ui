import { defineRecordDialog } from '@tc96/patterns/record-dialog/core'
import { recordDialogDocumentUntitled } from './document-labels'

export const documentRecordDialogSchema = defineRecordDialog({
  key: 'documents',
  headline: {
    title: {
      label: 'Título do documento',
      placeholder: recordDialogDocumentUntitled,
    },
  },
  properties: [],
  defaults: [],
  texts: {
    discardCancel: 'Continuar editando',
    discardConfirm: 'Descartar',
    discardDescription: 'O que você escreveu será perdido.',
    discardTitle: 'Descartar o documento?',
    cancel: 'Cancelar',
    saveFailed: 'Não foi possível salvar o documento.',
    submit: 'Criar documento',
    submitting: 'Salvando',
    title: 'Novo documento',
  },
})

export type DocumentRecordDialogSchema = typeof documentRecordDialogSchema
