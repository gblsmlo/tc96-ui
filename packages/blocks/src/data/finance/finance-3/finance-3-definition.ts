import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import {
  financeLabels,
  financeTerms,
  financeTexts,
} from '../shared/finance-labels'
import type { FinanceStatementLine, FinanceStatementRow } from '../shared/types'

export const financeStatementRowOf = (
  line: FinanceStatementLine,
): FinanceStatementRow => ({ ...line, canOpen: line.entryId !== null })

export const finance3Definition = defineCollection({
  key: 'finance-statement',
  record: {
    type: collectionType<FinanceStatementRow>(),
    key: 'id',
    label: 'title',
    openWhen: { canOpen: true },
  },
  layouts: { datatable: true },
  views: { all: true, saved: true },
  columns: [
    { id: 'day', size: 120, hideable: true, icon: 'date' },
    { id: 'title', size: 320, loading: 'title' },
    { id: 'kind', size: 190, hideable: true, icon: 'type' },
    { id: 'counterpartAccount', size: 170, hideable: true, icon: 'account' },
    { id: 'category', size: 170, hideable: true, icon: 'category' },
    { id: 'reason', size: 200, hideable: true, icon: 'reason' },
    { id: 'amount', size: 150, hideable: true, icon: 'amount' },
    {
      id: 'balance',
      size: 220,
      hideable: true,
      icon: 'balance',
    },
  ],
  filters: {
    account: { options: 'accounts', icon: 'account' },
    period: { options: 'periods', icon: 'date' },
  },
  edits: ['categoryId'],
  events: { export: collectionType<null>() },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  defaults: {
    pageSize: 20,
    visibleColumns: ['day', 'title', 'kind', 'category', 'amount', 'balance'],
  },
  labels: {
    columns: {
      amount: financeTerms.amount,
      balance: financeTerms.balance,
      category: financeTerms.category,
      counterpartAccount: financeTerms.counterpartAccount,
      day: financeTerms.date,
      kind: financeTerms.type,
      reason: 'Reason',
      title: 'Description',
    },
    filters: { account: financeTerms.account, period: 'Period' },
    anyValue: { account: 'All', period: 'All' },
    views: { all: 'All' },
  },
  texts: {
    create: 'New adjustment',
    ...financeTexts,
    empty: 'No transactions in this period.',
    emptyFiltered: 'No transactions match these filters.',
    emptyGroup: 'No transactions in this group.',
    errorTitle: 'Could not load the statement',
    export: 'Export month',
    exportError: 'Could not export the month',
    exportRetry: 'Try again',
    inflow: 'Inflow',
    loading: 'Loading transactions',
    noCategory: financeTerms.noCategory,
    outflow: 'Outflow',
    pagination: 'Statement pagination',
    statementKinds: financeLabels.statementKinds,
    title: 'Statement',
    toolbar: 'Statement controls',
    viewCount: {
      one: '{label}, {count} transaction',
      other: '{label}, {count} transactions',
    },
  },
})
