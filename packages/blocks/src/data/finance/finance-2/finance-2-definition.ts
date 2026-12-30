import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import {
  financeLabels,
  financeTerms,
  financeTexts,
} from '../shared/finance-labels'
import { financeChargeStatuses } from '../shared/finance-options'
import type { FinanceReceivable, FinanceReceivableRow } from '../shared/types'

const { chargeStatuses } = financeLabels

export const financeReceivableRowOf = (
  record: FinanceReceivable,
): FinanceReceivableRow => ({
  ...record,
  canIssueCharge: record.chargeAction === 'issue',
  canReissueCharge: record.chargeAction === 'reissue',
})

export const finance2Definition = defineCollection({
  key: 'finance-receivables',
  record: {
    type: collectionType<FinanceReceivableRow>(),
    key: 'id',
    label: 'title',
  },
  layouts: { datatable: true },
  views: { all: true, saved: true },
  columns: [
    { id: 'title', size: 320, loading: 'title' },
    { id: 'service', size: 240, hideable: true, icon: 'service' },
    { id: 'installment', size: 120, hideable: true, icon: 'installment' },
    { id: 'due', sort: 'due', size: 160, hideable: true, icon: 'due' },
    { id: 'lastContact', size: 150, hideable: true, icon: 'lastContact' },
    {
      id: 'charge',
      size: 260,
      hideable: true,
      icon: 'charge',
      loading: 'badge',
    },
    { id: 'amount', sort: 'amount', size: 140, hideable: true, icon: 'amount' },
  ],
  sorts: ['due', 'amount'],
  filters: {
    stage: { options: financeChargeStatuses, multiple: true, icon: 'status' },
  },
  groupings: { stage: { field: 'charge', options: financeChargeStatuses } },
  actions: {
    contact: {
      on: 'selection',
      icon: 'lastContact',
      when: { canContact: true },
    },
    collected: { on: 'selection', icon: 'collected' },
    issueCharge: {
      on: 'selection',
      icon: 'charge',
      when: { canIssueCharge: true },
    },
    reissueCharge: {
      on: 'selection',
      icon: 'reissue',
      when: { canReissueCharge: true },
    },
    exportSelected: { on: 'selection', icon: 'export' },
  },
  edits: ['charge'],
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  selection: true,
  savePreference: true,
  defaults: { pageSize: 20 },
  labels: {
    columns: {
      amount: financeTerms.amount,
      charge: financeTerms.charge,
      due: financeTerms.due,
      installment: 'Installment',
      lastContact: 'Last contact',
      service: 'Service',
      title: financeTerms.client,
    },
    sorts: { due: financeTerms.due, amount: financeTerms.amount },
    filters: { stage: financeTerms.charge },
    options: { stage: chargeStatuses },
    groupings: { stage: financeTerms.charge },
    actions: {
      contact: 'Collect',
      collected: 'Mark as collected',
      issueCharge: 'Issue charge',
      reissueCharge: 'Reissue charge',
      exportSelected: 'Export',
    },
    views: { all: 'All' },
  },
  texts: {
    ...financeTexts,
    chargeFailed: 'Charge failed on {day}',
    create: 'New entry',
    empty: 'No installments overdue or due in the next 3 days.',
    emptyFiltered: 'No installments match these filters.',
    emptyGroup: 'No installments in this group.',
    installmentOf: '{number} of {count}',
    errorTitle: 'Could not load the collection queue',
    loading: 'Loading charges',
    noCharge: financeTerms.noCharge,
    pagination: 'Collection queue pagination',
    selectAll: 'Select all installments',
    selectionActions: 'Actions for the selected installments',
    title: financeTerms.charge,
    toolbar: 'Collection controls',
    truncated: 'Showing the 500 most overdue installments.',
    viewCount: {
      one: '{label}, {count} installment',
      other: '{label}, {count} installments',
    },
  },
})
