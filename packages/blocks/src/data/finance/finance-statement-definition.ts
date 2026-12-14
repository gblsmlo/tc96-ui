import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import { financeLabels, financeTerms, financeTexts } from './finance-labels'
import type { FinanceStatementLine, FinanceStatementRow } from './types'

export const financeStatementRowOf = (
  line: FinanceStatementLine,
): FinanceStatementRow => ({ ...line, canOpen: line.entryId !== null })

export const financeStatementDefinition = defineCollection({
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
    { id: 'title', size: 320, loading: 'title' },
    { id: 'day', size: 120, hideable: true, icon: 'date' },
    { id: 'kind', size: 190, hideable: true, icon: 'type' },
    { id: 'counterpartAccount', size: 170, hideable: true, icon: 'account' },
    { id: 'category', size: 170, hideable: true, icon: 'category' },
    { id: 'reason', size: 200, hideable: true, icon: 'reason' },
    { id: 'amount', size: 150, hideable: true, icon: 'amount', align: 'end' },
    {
      id: 'balance',
      size: 220,
      hideable: true,
      icon: 'balance',
      align: 'end',
    },
  ],
  filters: {
    account: { options: 'accounts', icon: 'account' },
    period: { options: 'periods', icon: 'date' },
  },
  events: { export: collectionType<null>() },
  pagination: true,
  savePreference: true,
  defaults: {
    visibleColumns: ['title', 'day', 'kind', 'category', 'amount', 'balance'],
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
