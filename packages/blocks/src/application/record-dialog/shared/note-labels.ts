import type { RecordPropertyDisplayLabels } from '@tc96/patterns/properties/composition/record-property-value/record-property-value'
import { ptBRPropertyLabels } from '@tc96/patterns/properties/core'

export const recordDialogNoteBody = {
  label: 'Conteúdo da nota',
  placeholder: 'Comece a escrever sua nota',
} as const

export const recordDialogNoteEditTexts = {
  copyLink: 'Copiar link',
  submit: 'Salvar nota',
  title: 'Editar nota',
} as const

export const recordDialogNoteDisplayLabels = {
  select: ptBRPropertyLabels.select,
  text: ptBRPropertyLabels.text,
} satisfies RecordPropertyDisplayLabels

export function resolveRecordDialogNoteDisplayLabels(
  labels?: RecordPropertyDisplayLabels,
): RecordPropertyDisplayLabels {
  const base = recordDialogNoteDisplayLabels
  return {
    date: labels?.date,
    people: labels?.people,
    schedule: labels?.schedule,
    select: { ...base.select, ...labels?.select },
    tags: labels?.tags,
    text: { ...base.text, ...labels?.text },
  }
}
