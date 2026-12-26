import type { RecordPropertyDisplayLabels } from '@tc96/patterns/properties/composition/record-property-value/record-property-value'
import { ptBRPropertyLabels } from '@tc96/patterns/properties/core'

export const recordDialogTaskDisplayLabels = {
  date: ptBRPropertyLabels.date,
  people: {
    ...ptBRPropertyLabels.people,
    add: 'Adicionar responsável',
    count: (count: number) =>
      `${count} ${count === 1 ? 'responsável' : 'responsáveis'}`,
  },
  select: ptBRPropertyLabels.select,
  tags: ptBRPropertyLabels.tags,
  text: ptBRPropertyLabels.text,
} satisfies RecordPropertyDisplayLabels
