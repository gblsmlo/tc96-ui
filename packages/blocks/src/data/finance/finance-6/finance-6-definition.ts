import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import { financeTexts } from '../shared/finance-labels'
import type { InstallmentPurchase } from './types'

const columnLabels = {
  amount: 'Each month',
  ends: 'Ends in',
  progress: 'Installments',
  remaining: 'Still owed',
  title: 'Purchase',
}

export const finance6Definition = defineCollection({
  key: 'household-installments',
  record: {
    type: collectionType<InstallmentPurchase>(),
    key: 'id',
    label: 'title',
  },
  layouts: { datatable: true },
  columns: [
    { id: 'title', size: 280, loading: 'title' },
    { id: 'progress', size: 170, hideable: true, icon: 'installment' },
    { id: 'amount', sort: 'amount', size: 150, icon: 'amount' },
    {
      id: 'remaining',
      sort: 'remaining',
      size: 150,
      hideable: true,
      icon: 'amount',
    },
    { id: 'ends', sort: 'ends', size: 140, hideable: true, icon: 'date' },
  ],
  sorts: ['ends', 'amount', 'remaining'],
  filters: { card: { options: 'cards', icon: 'account' } },
  actions: { payOff: { on: 'row' }, markRefunded: { on: 'row' } },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  defaults: { pageSize: 20, sort: { id: 'ends', direction: 'asc' } },
  labels: {
    columns: columnLabels,
    sorts: {
      amount: columnLabels.amount,
      ends: columnLabels.ends,
      remaining: columnLabels.remaining,
    },
    filters: { card: 'Card' },
    anyValue: { card: 'All' },
    actions: { markRefunded: 'Mark as refunded', payOff: 'Pay it off early' },
  },
  texts: {
    ...financeTexts,
    create: 'New purchase',
    empty: 'No open installments.',
    emptyFiltered: 'No purchases match these filters.',
    errorTitle: 'Could not load the installments',
    installment: '{paid} of {count}',
    loading: 'Loading installments',
    months: 'What installments take in each month',
    monthsAdded: 'Adds {amount} a month',
    pagination: 'Installments pagination',
    title: 'Installments',
    toolbar: 'Installment controls',
    tryAmount: 'Try a purchase of',
    tryCount: 'Number of installments',
  },
})
