import { cardLoadLabels } from './shared.ts'
import type { Card9Labels } from '@tc96/blocks/application/card/card-9/types'

const labels: Card9Labels = {
  ...cardLoadLabels,
  address: 'Endereço',
  duration: 'Tempo de entrega',
  errorTitle: 'Não foi possível carregar a entrega',
  loading: 'Carregando entrega',
  more: 'Mais ações da entrega',
  notes: 'Observações da entrega',
  title: 'Detalhes da entrega',
  tracking: 'Rastreio',
}

export const card9PtBr = { labels }
