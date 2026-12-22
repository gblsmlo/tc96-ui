import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import { financeTerms, financeTexts } from '../shared/finance-labels'
import type { FinanceClientBalance } from '../shared/types'

export const finance5Definition = defineCollection({
  key: 'finance-client-money',
  record: {
    type: collectionType<FinanceClientBalance>(),
    key: 'id',
    label: 'title',
  },
  layouts: { datatable: true },
  views: { all: true, saved: true },
  columns: [
    { id: 'title', size: 320, loading: 'title' },
    {
      id: 'balance',
      size: 180,
      hideable: true,
      icon: 'balance',
    },
  ],
  sorts: ['title', 'balance'],
  events: { export: collectionType<null>() },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  defaults: { pageSize: 20 },
  labels: {
    columns: { balance: financeTerms.balance, title: financeTerms.client },
    sorts: { title: financeTerms.client, balance: financeTerms.balance },
    views: { all: 'Todos' },
  },
  texts: {
    create: 'Nova movimentação',
    ...financeTexts,
    empty: 'Nenhum valor de clientes em custódia.',
    emptyFiltered: 'Nenhum valor de clientes com esses filtros.',
    emptyGroup: 'Nenhum cliente neste grupo.',
    errorTitle: 'Não foi possível carregar os valores de clientes',
    loading: 'Carregando valores de clientes',
    pagination: 'Paginação de valores de clientes',
    title: 'Valores de clientes',
    toolbar: 'Controles de valores de clientes',
    viewCount: {
      one: '{label}, {count} cliente',
      other: '{label}, {count} clientes',
    },
  },
})
