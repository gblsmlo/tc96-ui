import { listLoadLabels } from './shared.ts'
import type { List3Labels } from '@tc96/blocks/application/list/list-3/types'

const labels: List3Labels = {
  ...listLoadLabels,
  errorTitle: 'Não foi possível carregar as transações',
  loading: 'Carregando transações',
  credit: 'Entrada',
  debit: 'Saída',
  emptyDescription: 'As transações aparecem aqui quando houver movimentações.',
  emptyTitle: 'Nenhuma transação no período',
  period: 'Período',
  periods: { month: 'Mês', week: 'Semana', year: 'Ano' },
  title: 'Transações',
}

export const list3PtBr = { labels }
