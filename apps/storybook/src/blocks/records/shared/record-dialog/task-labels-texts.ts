import type { RecordPropertyDisplayLabels } from '@tc96/patterns/properties/composition/record-property-value/record-property-value'
import { properties as ptBRPropertyLabels } from '@tc96/locales/pt-BR/patterns/properties'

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
