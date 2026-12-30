import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import {
  financeInvoiceStateLabels,
  financeTerms,
  financeTexts,
} from '../shared/finance-labels'
import type { CardPurchase, CardPurchaseScope } from './types'

/** Whose a purchase is, in the order the filter and the cell offer. */
export const cardPurchaseScopes: readonly CardPurchaseScope[] = [
  'house',
  'private',
]

const columnLabels = {
  amount: financeTerms.amount,
  buyer: 'Bought by',
  category: financeTerms.category,
  day: financeTerms.date,
  installment: 'Installment',
  scope: 'Whose it is',
  title: 'Purchase',
}

export const finance9Definition = defineCollection({
  key: 'finance-card-invoice',
  record: {
    type: collectionType<CardPurchase>(),
    key: 'id',
    label: 'title',
    openWhen: { canOpen: true },
  },
  layouts: { datatable: true },
  columns: [
    { id: 'day', sort: 'day', size: 120, hideable: true, icon: 'date' },
    { id: 'title', size: 300, loading: 'title' },
    { id: 'category', size: 190, hideable: true, icon: 'category' },
    { id: 'installment', size: 130, hideable: true, icon: 'installment' },
    {
      id: 'buyer',
      size: 190,
      hideable: true,
      icon: 'person',
      loading: 'avatar',
    },
    { id: 'scope', size: 160, hideable: true, icon: 'scope' },
    { id: 'amount', sort: 'amount', size: 150, icon: 'amount' },
  ],
  sorts: ['day', 'amount'],
  filters: {
    category: { options: 'categories', icon: 'category' },
    buyer: { options: 'buyers', icon: 'person' },
    scope: { options: cardPurchaseScopes, icon: 'scope' },
  },
  actions: {
    dispute: { on: 'row', icon: 'flag', when: { canDispute: true } },
  },
  edits: ['categoryId', 'shared'],
  events: {
    export: collectionType<null>(),
    invoice: collectionType<string>(),
    pay: collectionType<string>(),
  },
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  defaults: { pageSize: 20, sort: { id: 'day', direction: 'desc' } },
  labels: {
    columns: columnLabels,
    sorts: { amount: columnLabels.amount, day: columnLabels.day },
    filters: {
      buyer: columnLabels.buyer,
      category: columnLabels.category,
      scope: columnLabels.scope,
    },
    options: { scope: { house: 'The house', private: 'Private' } },
    anyValue: { buyer: 'All', category: 'All', scope: 'All' },
    actions: { dispute: 'Dispute purchase' },
  },
  texts: {
    ...financeTexts,
    disputed: 'Disputed',
    empty: 'No purchases in this invoice.',
    emptyFiltered: 'No purchases match these filters.',
    errorTitle: 'Could not load the purchases',
    export: 'Export invoice',
    installment: '{number}/{count}',
    installmentOf: '{number} of {count}',
    invoiceChoice: 'Invoice on screen',
    invoiceDue: 'Due on',
    invoiceState: financeTerms.status,
    invoiceStates: financeInvoiceStateLabels,
    invoiceTotal: 'Total of {month}',
    invoices: 'Invoices',
    loading: 'Loading purchases',
    noBuyer: 'No buyer',
    noCategory: financeTerms.noCategory,
    pagination: 'Purchases pagination',
    payInvoice: 'Pay invoice',
    title: 'Purchases',
    toolbar: 'Purchase controls',
  },
})
