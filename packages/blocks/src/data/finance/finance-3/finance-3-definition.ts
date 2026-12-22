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
      reason: 'Motivo',
      title: 'Descrição',
    },
    filters: { account: financeTerms.account, period: 'Período' },
    anyValue: { account: 'Todos', period: 'Todos' },
    views: { all: 'Todos' },
  },
  texts: {
    create: 'Novo ajuste',
    ...financeTexts,
    empty: 'Nenhuma movimentação neste período.',
    emptyFiltered: 'Nenhuma movimentação com esses filtros.',
    emptyGroup: 'Nenhuma movimentação neste grupo.',
    errorTitle: 'Não foi possível carregar o extrato',
    export: 'Exportar mês',
    exportError: 'Não foi possível exportar o mês',
    exportRetry: 'Tentar de novo',
    inflow: 'Entrada',
    loading: 'Carregando movimentações',
    noCategory: financeTerms.noCategory,
    outflow: 'Saída',
    pagination: 'Paginação do extrato',
    statementKinds: financeLabels.statementKinds,
    title: 'Extrato',
    toolbar: 'Controles do extrato',
    viewCount: {
      one: '{label}, {count} movimentação',
      other: '{label}, {count} movimentações',
    },
  },
})
