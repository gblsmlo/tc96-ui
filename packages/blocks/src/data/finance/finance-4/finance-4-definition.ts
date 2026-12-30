import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import {
  financeLabels,
  financePaymentMethodLabels,
  financeTerms,
  financeTexts,
} from '../shared/finance-labels'
import {
  financePaymentMethods,
  financePaymentStatuses,
} from '../shared/finance-options'
import type { FinancePayment } from '../shared/types'

const { paymentStatuses } = financeLabels

export const finance4Definition = defineCollection({
  key: 'finance-payments',
  record: {
    type: collectionType<FinancePayment>(),
    key: 'id',
    label: 'title',
  },
  layouts: { datatable: true },
  views: { all: true, saved: true },
  columns: [
    { id: 'id', size: 120, loading: 'text' },
    { id: 'date', sort: 'date', size: 140, hideable: true, icon: 'date' },
    { id: 'title', size: 280, loading: 'title' },
    { id: 'client', sort: 'client', size: 220, hideable: true, icon: 'client' },
    {
      id: 'status',
      size: 150,
      hideable: true,
      icon: 'status',
      loading: 'badge',
    },
    { id: 'method', size: 180, hideable: true, icon: 'method' },
    { id: 'amount', sort: 'amount', size: 150, hideable: true, icon: 'amount' },
  ],
  sorts: ['date', 'amount', 'client'],
  filters: {
    stage: { options: financePaymentStatuses, multiple: true, icon: 'status' },
    method: { options: financePaymentMethods, icon: 'method' },
  },
  groupings: { stage: { field: 'status', options: financePaymentStatuses } },
  actions: {
    refund: { on: 'selection', icon: 'refund' },
    flag: { on: 'selection', icon: 'flag' },
    exportSelected: { on: 'selection', icon: 'export' },
  },
  edits: ['status'],
  events: { export: collectionType<null>() },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  selection: true,
  savePreference: true,
  defaults: { pageSize: 20 },
  labels: {
    columns: {
      amount: financeTerms.amount,
      client: financeTerms.client,
      date: financeTerms.date,
      id: financeTerms.id,
      method: financeTerms.method,
      status: financeTerms.status,
      title: 'Payment',
    },
    sorts: {
      date: financeTerms.date,
      amount: financeTerms.amount,
      client: financeTerms.client,
    },
    filters: { stage: financeTerms.status, method: financeTerms.method },
    options: { stage: paymentStatuses, method: financePaymentMethodLabels },
    anyValue: { method: 'All' },
    groupings: { stage: financeTerms.status },
    actions: {
      refund: 'Refund',
      flag: 'Flag',
      exportSelected: 'Export',
    },
    views: { all: 'All' },
  },
  texts: {
    create: 'New payment',
    ...financeTexts,
    empty: 'No payments to show.',
    emptyFiltered: 'No payments match these filters.',
    emptyGroup: 'No payments in this group.',
    errorTitle: 'Could not load the payments',
    loading: 'Loading payments',
    pagination: 'Payments pagination',
    selectAll: 'Select all payments',
    selectionActions: 'Actions for the selected payments',
    title: 'Payments',
    toolbar: 'Payment controls',
    viewCount: {
      one: '{label}, {count} payment',
      other: '{label}, {count} payments',
    },
  },
})
