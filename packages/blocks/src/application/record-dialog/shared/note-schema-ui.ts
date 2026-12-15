import { defineRecordDialog } from '@tc96/patterns/record-dialog/core'
import {
  priorityLabels,
  propertyLabels,
  statusLabels,
} from '@tc96/primitives/lib/vocabulary'

const statuses = ['backlog', 'todo', 'in-progress', 'done', 'canceled'] as const

const priorities = ['urgent', 'high', 'medium', 'low'] as const

export const noteRecordDialogSchema = defineRecordDialog({
  key: 'notes',
  headline: {
    title: {
      label: 'Título da nota',
      placeholder: 'Nota sem título',
      required: true,
    },
  },
  properties: [
    {
      icon: 'status',
      id: 'status',
      kind: 'select',
      label: propertyLabels.status,
      options: statuses.map((value) => ({
        appearance: { kind: 'status', value },
        label: statusLabels[value],
        value,
      })),
    },
    {
      allowEmpty: true,
      icon: 'priority',
      id: 'priority',
      kind: 'select',
      label: propertyLabels.priority,
      options: priorities.map((value) => ({
        appearance: { kind: 'priority', value },
        label: priorityLabels[value],
        value,
      })),
    },
    {
      icon: 'person',
      id: 'responsible',
      kind: 'person',
      label: propertyLabels.owner,
    },
  ],
  defaults: ['status', 'priority', 'responsible'],
  texts: {
    discardCancel: 'Continuar editando',
    discardConfirm: 'Descartar',
    discardDescription: 'O que você escreveu será perdido.',
    discardTitle: 'Descartar a nota?',
    cancel: 'Cancelar',
    moreProperties: 'Mais propriedades',
    saveFailed: 'Não foi possível salvar a nota.',
    submit: 'Criar nota',
    submitting: 'Salvando',
    title: 'Nova nota',
    titleRequired: 'Dê um título à nota.',
  },
})

export type NoteRecordDialogSchema = typeof noteRecordDialogSchema
