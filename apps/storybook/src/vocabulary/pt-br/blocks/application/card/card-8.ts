import { cardLoadLabels } from './shared.ts'
import type { Card8Labels } from '@tc96/blocks/application/card/card-8/types'

const labels: Card8Labels = {
  ...cardLoadLabels,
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

export const card8PtBr = { labels }
