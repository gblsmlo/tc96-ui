import type { RecordPropertyDisplayLabels } from '@tc96/patterns/properties/composition/record-property-value/record-property-value'
import { ptBRPropertyLabels } from '@tc96/patterns/properties/core'

export const recordDialogCalendarMessages = {
  endBeforeStart: 'O horário de término deve ser depois do início.',
  missingTime: 'Escolha um horário de início e de término.',
} as const

export const recordDialogCalendarDisplayLabels = {
  people: {
    ...ptBRPropertyLabels.people,
    add: 'Adicionar convidado',
    count: (count: number) =>
      `${count} ${count === 1 ? 'convidado' : 'convidados'}`,
  },
  schedule: ptBRPropertyLabels.schedule,
  text: ptBRPropertyLabels.text,
} satisfies RecordPropertyDisplayLabels

export function resolveRecordDialogCalendarDisplayLabels(
  labels?: RecordPropertyDisplayLabels,
): RecordPropertyDisplayLabels {
  const base = recordDialogCalendarDisplayLabels
  return {
    date: labels?.date,
    people: { ...base.people, ...labels?.people },
    schedule: { ...base.schedule, ...labels?.schedule },
    select: labels?.select,
    tags: labels?.tags,
    text: { ...base.text, ...labels?.text },
  }
}
