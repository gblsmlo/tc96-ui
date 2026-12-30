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
    { id: 'title', sort: 'title', size: 320, loading: 'title' },
    {
      id: 'balance',
      sort: 'balance',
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
    views: { all: 'All' },
  },
  texts: {
    create: 'New transaction',
    ...financeTexts,
    empty: 'No client money in custody.',
    emptyFiltered: 'No client money matches these filters.',
    emptyGroup: 'No clients in this group.',
    errorTitle: 'Could not load the client money',
    loading: 'Loading client money',
    pagination: 'Client money pagination',
    title: 'Client money',
    toolbar: 'Client money controls',
    viewCount: {
      one: '{label}, {count} client',
      other: '{label}, {count} clients',
    },
  },
})
