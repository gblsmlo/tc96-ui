import { propertyLabels } from '../../../vocabulary.ts'
import { listLoadLabels } from './shared.ts'
import type { List6Labels } from '@tc96/blocks/application/list/list-6/types'

const labels: List6Labels = {
  ...listLoadLabels,
  errorTitle: 'Não foi possível carregar os ativos',
  loading: 'Carregando ativos',
  columnChange: 'Variação',
  columnName: 'Ativo',
  columnPrice: 'Preço',
  columnStatus: propertyLabels.status,
  emptyDescription: 'Nenhum ativo para mostrar agora.',
  emptyTitle: 'Sem ativos',
  noResultDescription: 'Tente buscar por outro nome.',
  noResultTitle: 'Nenhum ativo encontrado',
  search: 'Buscar ativos',
  searchPlaceholder: 'Buscar ativos',
  statuses: {
    delayed: 'Atrasado',
    halted: 'Suspenso',
    live: 'Ao vivo',
  },
  title: 'Maiores variações',
}

export const list6PtBr = { labels }
