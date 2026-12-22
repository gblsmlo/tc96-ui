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
    { id: 'due', size: 160, hideable: true, icon: 'due' },
    { id: 'lastContact', size: 150, hideable: true, icon: 'lastContact' },
    {
      id: 'charge',
      size: 260,
      hideable: true,
      icon: 'charge',
      loading: 'badge',
    },
    { id: 'amount', size: 140, hideable: true, icon: 'amount' },
  ],
  sorts: ['due', 'amount'],
  filters: {
    stage: { options: financeChargeStatuses, multiple: true, icon: 'status' },
  },
  groupings: { stage: { field: 'charge', options: financeChargeStatuses } },
  actions: {
    contact: { on: 'row', when: { canContact: true } },
    collected: { on: ['row', 'selection'], icon: 'collected' },
    issueCharge: { on: 'row', when: { canIssueCharge: true } },
    reissueCharge: { on: 'row', when: { canReissueCharge: true } },
    exportSelected: { on: 'selection', icon: 'export' },
  },
  edits: ['charge'],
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
      charge: financeTerms.charge,
      due: financeTerms.due,
      installment: 'Parcela',
      lastContact: 'Último contato',
      service: 'Serviço',
      title: financeTerms.client,
    },
    sorts: { due: financeTerms.due, amount: financeTerms.amount },
    filters: { stage: financeTerms.charge },
    options: { stage: chargeStatuses },
    groupings: { stage: financeTerms.charge },
    actions: {
      contact: 'Cobrar',
      collected: 'Marcar cobrado',
      issueCharge: 'Emitir cobrança',
      reissueCharge: 'Reemitir cobrança',
      exportSelected: 'Exportar',
    },
    views: { all: 'Todos' },
  },
  texts: {
    ...financeTexts,
    chargeFailed: 'Falha ao gerar cobrança em {day}',
    create: 'Novo lançamento',
    empty: 'Nenhuma parcela vencida ou a vencer nos próximos 3 dias.',
    emptyFiltered: 'Nenhuma parcela com esses filtros.',
    emptyGroup: 'Nenhuma parcela neste grupo.',
    installmentOf: '{number} de {count}',
    errorTitle: 'Não foi possível carregar a fila de cobrança',
    loading: 'Carregando cobranças',
    noCharge: financeTerms.noCharge,
    pagination: 'Paginação da fila de cobrança',
    selectAll: 'Selecionar todas as parcelas',
    selectionActions: 'Ações das parcelas selecionadas',
    title: financeTerms.charge,
    toolbar: 'Controles de cobrança',
    truncated: 'Mostrando as 500 parcelas mais atrasadas.',
    viewCount: {
      one: '{label}, {count} parcela',
      other: '{label}, {count} parcelas',
    },
  },
})
