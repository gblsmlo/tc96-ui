import { accountRoleLabels, propertyLabels } from '@tc96/ui/lib/vocabulary'
import {
  collectionViewType,
  defineCollectionView,
} from '@tc96/ui/patterns/collection-view/core'
import { defineCollectionParts } from '@tc96/ui/patterns/collection-view/parts'
import { FinanceAccountText } from '../finance-accounts'
import {
  FinanceAmountField,
  FinanceDateField,
  FinanceTextField,
  FinanceTitleCell,
} from '../finance-fields'
import {
  financeDefaultOptions,
  financeIcons,
  financeLabels,
  financeSignDirection,
  financeTexts,
} from '../finance-options'
import { FinanceExportButton, FinanceExportErrorNotice } from '../finance-slots'
import type {
  FinancePartsOptions,
  FinanceStatementLine,
  FinanceStatementRow,
} from '../types'

export const financeStatementRowOf = (
  line: FinanceStatementLine,
): FinanceStatementRow => ({ ...line, canOpen: line.entryId !== null })

export const financeStatementView = defineCollectionView({
  key: 'finance-statement',
  record: {
    type: collectionViewType<FinanceStatementRow>(),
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
  events: { export: collectionViewType<null>() },
  pagination: true,
  savePreference: true,
  defaults: {
    visibleColumns: ['title', 'day', 'kind', 'category', 'amount', 'balance'],
  },
  labels: {
    columns: {
      amount: propertyLabels.amount,
      balance: propertyLabels.balance,
      category: propertyLabels.category,
      counterpartAccount: accountRoleLabels.counterpart(propertyLabels.account),
      day: 'Data',
      kind: propertyLabels.type,
      reason: 'Motivo',
      title: 'Descrição',
    },
    filters: { account: propertyLabels.account, period: 'Período' },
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

export const financeStatementParts = defineCollectionParts<
  typeof financeStatementView,
  FinancePartsOptions
>(financeStatementView, {
  cells: {
    title: FinanceTitleCell,
    day: (cell) => (
      <FinanceDateField
        cell={cell}
        label={cell.labels.columns.day}
        value={cell.record.day}
      />
    ),
    kind: ({ record, texts }) => {
      if (record.kind === 'settlement' && record.amountCents !== 0)
        return (
          <FinanceTextField
            value={record.amountCents > 0 ? texts.inflow : texts.outflow}
          />
        )
      return <FinanceTextField value={texts.statementKinds[record.kind]} />
    },
    counterpartAccount: ({ record, texts }) => (
      <FinanceAccountText
        label={record.counterpartAccount}
        texts={texts}
        type={record.counterpartAccountType}
      />
    ),
    category: ({ record }) => <FinanceTextField value={record.category} />,
    reason: ({ record }) => <FinanceTextField value={record.reason} />,
    amount: (cell) => (
      <FinanceAmountField
        cell={cell}
        cents={cell.record.amountCents}
        direction={
          cell.record.kind === 'opening'
            ? 'none'
            : financeSignDirection(cell.record.amountCents)
        }
        label={cell.labels.columns.amount}
        named
      />
    ),
    balance: (cell) => (
      <FinanceAmountField
        cell={cell}
        cents={cell.record.balanceCents}
        label={cell.labels.columns.balance}
      />
    ),
  },
  icons: financeIcons,
  slots: {
    beforeRecords: FinanceExportErrorNotice,
    toolbarEnd: FinanceExportButton,
  },
  options: financeDefaultOptions,
})
