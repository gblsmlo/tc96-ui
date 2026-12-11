import { paymentMethodLabels, propertyLabels } from '@tc96/ui/lib/vocabulary'
import {
  collectionViewType,
  defineCollectionView,
} from '@tc96/ui/patterns/collection-view/core'
import { defineCollectionParts } from '@tc96/ui/patterns/collection-view/parts'
import {
  FinanceAmountField,
  FinanceDateField,
  FinanceStageField,
  FinanceTextField,
  FinanceTitleCell,
} from '../finance-fields'
import {
  financeDefaultOptions,
  financeIcons,
  financeLabels,
  financePaymentMethodIcons,
  financePaymentMethods,
  financePaymentStatusAppearance,
  financePaymentStatuses,
  financeStageOptions,
  financeTexts,
} from '../finance-options'
import { FinanceExportButton } from '../finance-slots'
import type { FinancePartsOptions, FinancePayment } from '../types'

const { paymentStatuses } = financeLabels

export const financePaymentsView = defineCollectionView({
  key: 'finance-payments',
  record: {
    type: collectionViewType<FinancePayment>(),
    key: 'id',
    label: 'title',
  },
  layouts: { datatable: true },
  views: { all: true, saved: true },
  columns: [
    { id: 'title', size: 320, loading: 'title' },
    { id: 'client', size: 220, hideable: true, icon: 'client' },
    { id: 'amount', size: 150, hideable: true, icon: 'amount', align: 'end' },
    {
      id: 'status',
      size: 150,
      hideable: true,
      icon: 'status',
      loading: 'badge',
    },
    { id: 'method', size: 180, hideable: true, icon: 'method' },
    { id: 'date', size: 140, hideable: true, icon: 'date' },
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
  events: { export: collectionViewType<null>() },
  pagination: true,
  selection: true,
  savePreference: true,
  labels: {
    columns: {
      amount: propertyLabels.amount,
      client: propertyLabels.client,
      date: 'Data',
      method: propertyLabels.method,
      status: propertyLabels.status,
      title: 'Pagamento',
    },
    sorts: {
      date: 'Data',
      amount: propertyLabels.amount,
      client: propertyLabels.client,
    },
    filters: { stage: propertyLabels.status, method: propertyLabels.method },
    options: { stage: paymentStatuses, method: paymentMethodLabels },
    anyValue: { method: 'Todos' },
    groupings: { stage: propertyLabels.status },
    actions: {
      refund: 'Estornar',
      flag: 'Sinalizar',
      exportSelected: 'Exportar',
    },
    views: { all: 'Todos' },
  },
  texts: {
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

const stageOptions = financeStageOptions(
  financePaymentStatuses,
  paymentStatuses,
  financePaymentStatusAppearance,
)

export const financePaymentsParts = defineCollectionParts<
  typeof financePaymentsView,
  FinancePartsOptions
>(financePaymentsView, {
  cells: {
    title: FinanceTitleCell,
    client: ({ record }) => <FinanceTextField value={record.client} />,
    amount: (cell) => (
      <FinanceAmountField
        cell={cell}
        cents={cell.record.amountCents}
        label={cell.labels.columns.amount}
      />
    ),
    status: ({ labels, record, report }) => (
      <FinanceStageField
        label={labels.columns.status}
        onChange={
          record.canEditStatus
            ? (stage) => {
                const value = financePaymentStatuses.find(
                  (item) => item === stage,
                )
                if (value)
                  report({
                    field: 'status',
                    id: record.id,
                    type: 'edit',
                    value,
                  })
              }
            : undefined
        }
        options={stageOptions.filter(
          (stage) => stage.id !== 'failed' || record.status === 'failed',
        )}
        value={record.status}
      />
    ),
    method: ({ labels, record }) => {
      const Icon = financePaymentMethodIcons[record.method]
      return (
        <span className="flex min-w-0 items-center gap-2">
          <Icon aria-hidden="true" className="size-4 shrink-0" />
          <span className="truncate">
            {labels.options.method[record.method]}
            {record.method === 'card' && record.lastFour
              ? ` •••• ${record.lastFour}`
              : ''}
          </span>
        </span>
      )
    },
    date: (cell) => (
      <FinanceDateField
        cell={cell}
        label={cell.labels.columns.date}
        value={cell.record.occurredAt}
      />
    ),
  },
  icons: financeIcons,
  slots: { toolbarEnd: FinanceExportButton },
  options: financeDefaultOptions,
})
