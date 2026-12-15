import { defineRecordDialog } from '@tc96/patterns/record-dialog/core'

export const weblinkRecordDialogSchema = defineRecordDialog({
  key: 'weblinks',
  properties: [],
  defaults: [],
  texts: {
    discardCancel: 'Continuar editando',
    discardConfirm: 'Descartar',
    discardDescription: 'O que você escreveu será perdido.',
    discardTitle: 'Descartar o weblink?',
    cancel: 'Cancelar',
    description: 'Cole o endereço de uma página para guardá-la nos documentos.',
    saveFailed: 'Não foi possível salvar o weblink.',
    submit: 'Salvar weblink',
    submitting: 'Salvando',
    title: 'Novo weblink',
  },
})

export type WeblinkRecordDialogSchema = typeof weblinkRecordDialogSchema
