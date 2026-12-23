import { cardLoadLabels } from './shared.ts'
import type { Card1Labels } from '@tc96/blocks/application/card/card-1/types'

const labels: Card1Labels = {
  ...cardLoadLabels,
  errorTitle: 'Não foi possível carregar os detalhes',
  loading: 'Carregando detalhes',
  title: 'Detalhes',
}

export const card1PtBr = { labels }
