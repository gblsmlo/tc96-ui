import { cardLoadLabels } from './shared.ts'
import type { Card5Labels } from '@tc96/blocks/application/card/card-5/types'

const labels: Card5Labels = {
  ...cardLoadLabels,
  errorTitle: 'Não foi possível carregar os atalhos',
  loading: 'Carregando atalhos',
  emptyDescription: 'Os atalhos disponíveis para você aparecem aqui.',
  emptyTitle: 'Nenhum atalho disponível',
  title: 'Atalhos rápidos',
}

export const card5PtBr = { labels }
