import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'
import type { ProductivityWidget7Labels } from '@tc96/blocks/widgets/productivity-widget/productivity-widget-7/types'

const labels: ProductivityWidget7Labels = {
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

export const productivityWidget7PtBr = { labels }
