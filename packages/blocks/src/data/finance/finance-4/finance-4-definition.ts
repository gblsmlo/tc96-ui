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
    { id: 'date', size: 140, hideable: true, icon: 'date' },
    { id: 'title', size: 280, loading: 'title' },
    { id: 'client', size: 220, hideable: true, icon: 'client' },
    {
      id: 'status',
      size: 150,
      hideable: true,
      icon: 'status',
      loading: 'badge',
    },
    { id: 'method', size: 180, hideable: true, icon: 'method' },
    { id: 'amount', size: 150, hideable: true, icon: 'amount' },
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
      title: 'Pagamento',
    },
    sorts: {
      date: financeTerms.date,
      amount: financeTerms.amount,
      client: financeTerms.client,
    },
    filters: { stage: financeTerms.status, method: financeTerms.method },
    options: { stage: paymentStatuses, method: financePaymentMethodLabels },
    anyValue: { method: 'Todos' },
    groupings: { stage: financeTerms.status },
    actions: {
      refund: 'Estornar',
      flag: 'Sinalizar',
      exportSelected: 'Exportar',
    },
    views: { all: 'Todos' },
  },
  texts: {
    create: 'Novo pagamento',
    ...financeTexts,
    empty: 'Nenhum pagamento para exibir.',
    emptyFiltered: 'Nenhum pagamento com esses filtros.',
    emptyGroup: 'Nenhum pagamento neste grupo.',
    errorTitle: 'Não foi possível carregar os pagamentos',
    loading: 'Carregando pagamentos',
    pagination: 'Paginação de pagamentos',
    selectAll: 'Selecionar todos os pagamentos',
    selectionActions: 'Ações dos pagamentos selecionados',
    title: 'Pagamentos',
    toolbar: 'Controles de pagamentos',
    viewCount: {
      one: '{label}, {count} pagamento',
      other: '{label}, {count} pagamentos',
    },
  },
})
