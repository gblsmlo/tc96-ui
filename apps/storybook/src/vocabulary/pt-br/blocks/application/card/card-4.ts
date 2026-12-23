import { cardLoadLabels } from './shared.ts'
import type { Card4Labels } from '@tc96/blocks/application/card/card-4/types'

const labels: Card4Labels = {
  ...cardLoadLabels,
  errorTitle: 'Não foi possível carregar as reuniões',
  loading: 'Carregando reuniões',
  attendees: (title) => `Participantes de ${title}`,
  emptyDescription: 'Quando houver reuniões marcadas, elas aparecem aqui.',
  emptyTitle: 'Nenhuma reunião hoje',
  join: 'Entrar',
  joinMeeting: (title) => `Entrar na reunião ${title}`,
  title: 'Agenda de reuniões',
}

export const card4PtBr = { labels }
