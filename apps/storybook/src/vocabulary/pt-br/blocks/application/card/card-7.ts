import { cardLoadLabels } from './shared.ts'
import type { Card7Labels } from '@tc96/blocks/application/card/card-7/types'

const labels: Card7Labels = {
  ...cardLoadLabels,
  action: 'Enviar proposta',
  errorTitle: 'Não foi possível carregar o contato',
  items: 'Negócios',
  loading: 'Carregando contato',
  stats: 'Resumo',
}

export const card7PtBr = { labels }
