import type { RecordPropertyDisplayLabels } from '@tc96/ui/web'
import { ptBRPropertyLabels } from '@tc96/ui/web'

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
