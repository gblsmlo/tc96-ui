import type { RecordPropertyDisplayLabels } from '@tc96/patterns/properties/composition/record-property-value/record-property-value'
import { properties as ptBRPropertyLabels } from '@tc96/locales/pt-BR/patterns/properties'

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
