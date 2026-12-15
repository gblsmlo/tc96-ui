import { defineRecordDialog } from '@tc96/patterns/record-dialog/core'

export const documentRecordDialogSchema = defineRecordDialog({
  key: 'documents',
  headline: {
    title: {
      label: 'Título do documento',
      placeholder: 'Documento sem título',
      required: true,
    },
  },
  properties: [],
  defaults: [],
  texts: {
    cancel: 'Cancelar',
    saveFailed: 'Não foi possível salvar o documento.',
    submit: 'Criar documento',
    submitting: 'Salvando',
    title: 'Novo documento',
    titleRequired: 'Dê um título ao documento.',
  },
})

export type DocumentRecordDialogSchema = typeof documentRecordDialogSchema
