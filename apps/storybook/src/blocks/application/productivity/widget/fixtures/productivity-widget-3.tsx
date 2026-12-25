import type { ProductivityWidget3Props } from '@tc96/blocks/application/productivity/widget/productivity-widget-3'

export const productivityWidget3Args = {
  changeFormat: { locale: 'pt-BR', style: 'percent' },
  change: 0.12,
  changeLabel: 'vs. trimestre anterior',
  data: [
    { label: 'jan.', value: 64 },
    { label: 'fev.', value: 92 },
    { label: 'mar.', value: 71 },
  ],
  stats: [
    { id: 'finished', label: 'Concluídas', value: 227 },
    { id: 'reviewed', label: 'Revisadas', value: 152 },
    { id: 'late', label: 'Atrasadas', value: 18 },
  ],
  title: 'Progresso das tarefas',
} satisfies ProductivityWidget3Props
