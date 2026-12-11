import { emptyValueLabels, propertyLabels } from '@tc96/ui/lib/vocabulary'
import {
  collectionViewType,
  defineCollectionView,
} from '@tc96/ui/patterns/collection-view/core'
import { defineCollectionParts } from '@tc96/ui/patterns/collection-view/parts'
import {
  FinanceAmountField,
  FinanceStageField,
  FinanceTextField,
  FinanceTitleCell,
  FinanceToneTextField,
} from '../finance-fields'
import {
  financeChargeAppearance,
  financeChargeStatuses,
  financeDefaultOptions,
  financeIcons,
  financeLabels,
  financeStageOptions,
  financeTexts,
  formatFinanceDay,
} from '../finance-options'
import { FinanceExportButton, FinanceTruncatedNotice } from '../finance-slots'
import type {
  FinanceChargeStatus,
  FinancePartsOptions,
  FinanceReceivable,
  FinanceReceivableRow,
} from '../types'

const { chargeStatuses } = financeLabels

export const financeReceivableRowOf = (
  record: FinanceReceivable,
): FinanceReceivableRow => ({
  ...record,
  canIssueCharge: record.chargeAction === 'issue',
  canReissueCharge: record.chargeAction === 'reissue',
})

export const financeReceivablesView = defineCollectionView({
  key: 'finance-receivables',
  record: {
    type: collectionViewType<FinanceReceivableRow>(),
    key: 'id',
    label: 'title',
  },
  layouts: { datatable: true },
  views: { all: true, saved: true },
  columns: [
    { id: 'title', size: 320, loading: 'title' },
    { id: 'installment', size: 260, hideable: true, icon: 'installment' },
    { id: 'amount', size: 140, hideable: true, icon: 'amount', align: 'end' },
    { id: 'due', size: 160, hideable: true, icon: 'due' },
    { id: 'lastContact', size: 150, hideable: true, icon: 'lastContact' },
    {
      id: 'charge',
      size: 260,
      hideable: true,
      icon: 'charge',
      loading: 'badge',
    },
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
  events: { export: collectionViewType<null>() },
  create: {},
  pagination: true,
  selection: true,
  savePreference: true,
  labels: {
    columns: {
      amount: propertyLabels.amount,
      charge: propertyLabels.charge,
      due: propertyLabels.due,
      installment: 'Parcela',
      lastContact: 'Último contato',
      title: propertyLabels.client,
    },
    sorts: { due: propertyLabels.due, amount: propertyLabels.amount },
    filters: { stage: propertyLabels.charge },
    options: { stage: chargeStatuses },
    groupings: { stage: propertyLabels.charge },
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
    errorTitle: 'Não foi possível carregar a fila de cobrança',
    loading: 'Carregando cobranças',
    noCharge: emptyValueLabels.display(propertyLabels.charge),
    pagination: 'Paginação da fila de cobrança',
    selectAll: 'Selecionar todas as parcelas',
    selectionActions: 'Ações das parcelas selecionadas',
    title: propertyLabels.charge,
    toolbar: 'Controles de cobrança',
    truncated: 'Mostrando as 500 parcelas mais atrasadas.',
    viewCount: {
      one: '{label}, {count} parcela',
      other: '{label}, {count} parcelas',
    },
  },
})

const providerCharges: readonly FinanceChargeStatus[] = [
  'amount_mismatch',
  'paid_after_cancel',
]

const stageOptions = financeStageOptions(
  financeChargeStatuses,
  chargeStatuses,
  financeChargeAppearance,
)

export const financeReceivablesParts = defineCollectionParts<
  typeof financeReceivablesView,
  FinancePartsOptions
>(financeReceivablesView, {
  cells: {
    title: FinanceTitleCell,
    installment: ({ record }) => (
      <FinanceTextField value={record.installment} />
    ),
    amount: (cell) => (
      <FinanceAmountField
        cell={cell}
        cents={cell.record.amountCents}
        label={cell.labels.columns.amount}
      />
    ),
    due: ({ record }) => <FinanceToneTextField value={record.due} />,
    lastContact: ({ record }) => (
      <FinanceTextField value={record.lastContact} />
    ),
    charge: ({ labels, locale, record, report, texts }) => {
      if (!record.charge && !record.chargeFailedOn)
        return <span className="text-muted-foreground">{texts.noCharge}</span>
      return (
        <span className="flex min-w-0 flex-wrap items-center gap-2">
          <FinanceStageField
            label={labels.columns.charge}
            onChange={
              record.canEditStatus
                ? (stage) => {
                    const value = financeChargeStatuses.find(
                      (item) => item === stage,
                    )
                    if (value)
                      report({
                        field: 'charge',
                        id: record.id,
                        type: 'edit',
                        value,
                      })
                  }
                : undefined
            }
            options={stageOptions.filter(
              (stage) =>
                !providerCharges.some((charge) => charge === stage.id) ||
                stage.id === record.charge,
            )}
            value={record.charge}
          />
          {record.chargeFailedOn ? (
            <span
              className="text-destructive-foreground"
              data-slot="finance-charge-failed"
            >
              {texts.chargeFailed.replace(
                '{day}',
                formatFinanceDay(record.chargeFailedOn, locale),
              )}
            </span>
          ) : null}
        </span>
      )
    },
  },
  icons: financeIcons,
  slots: {
    beforeRecords: FinanceTruncatedNotice,
    toolbarEnd: FinanceExportButton,
  },
  options: financeDefaultOptions,
})
