import { listLoadLabels } from './shared.ts'
import type { List1Labels } from '@tc96/blocks/application/list/list-1/types'

const labels: List1Labels = {
  ...listLoadLabels,
  errorTitle: 'Não foi possível carregar as métricas',
  loading: 'Carregando métricas',
  emptyDescription: 'As métricas aparecem aqui quando houver dados.',
  emptyTitle: 'Nenhuma métrica ainda',
  title: 'Métricas',
  trend: { down: 'Queda de', flat: 'Sem variação', up: 'Alta de' },
}

export const list1PtBr = { labels }
