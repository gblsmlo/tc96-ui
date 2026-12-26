import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'
import type { ProductivityWidget6Labels } from '@tc96/blocks/widgets/productivity-widget/productivity-widget-6/types'

const labels: ProductivityWidget6Labels = {
  ...widgetLoadLabels,
  emptyDescription: 'As próximas reuniões aparecem aqui.',
  emptyTitle: 'Nenhuma reunião agendada',
  errorTitle: 'Não foi possível carregar as reuniões',
  heading: 'Reunião',
  join: 'Entrar na reunião',
  joinTo: (title) => `Entrar na reunião ${title}`,
  loading: 'Carregando reuniões',
  more: (title) => `Mais ações de ${title}`,
  people: 'Participantes',
  title: 'Próximas reuniões',
}

export const productivityWidget6PtBr = { labels }
