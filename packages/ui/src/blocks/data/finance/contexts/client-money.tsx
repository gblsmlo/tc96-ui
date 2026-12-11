import { propertyLabels } from '@tc96/ui/lib/vocabulary'
import {
  collectionViewType,
  defineCollectionView,
} from '@tc96/ui/patterns/collection-view/core'
import { defineCollectionParts } from '@tc96/ui/patterns/collection-view/parts'
import { FinanceAmountField, FinanceTitleCell } from '../finance-fields'
import {
  financeDefaultOptions,
  financeIcons,
  financeTexts,
} from '../finance-options'
import { FinanceExportButton } from '../finance-slots'
import type { FinanceClientBalance, FinancePartsOptions } from '../types'

export const financeClientMoneyView = defineCollectionView({
  key: 'finance-client-money',
  record: {
    type: collectionViewType<FinanceClientBalance>(),
    key: 'id',
    label: 'title',
  },
  layouts: { datatable: true },
  views: { all: true, saved: true },
  columns: [
    { id: 'title', size: 320, loading: 'title' },
    {
      id: 'balance',
      size: 180,
      hideable: true,
      icon: 'balance',
      align: 'end',
    },
  ],
  sorts: ['title', 'balance'],
  events: { export: collectionViewType<null>() },
  pagination: true,
  savePreference: true,
  labels: {
    columns: { balance: propertyLabels.balance, title: propertyLabels.client },
    sorts: { title: propertyLabels.client, balance: propertyLabels.balance },
    views: { all: 'Todos' },
  },
  texts: {
    ...financeTexts,
    empty: 'Nenhum valor de clientes em custódia.',
    emptyFiltered: 'Nenhum valor de clientes com esses filtros.',
    emptyGroup: 'Nenhum cliente neste grupo.',
    errorTitle: 'Não foi possível carregar os valores de clientes',
    loading: 'Carregando valores de clientes',
    pagination: 'Paginação de valores de clientes',
    title: 'Valores de clientes',
    toolbar: 'Controles de valores de clientes',
    viewCount: {
      one: '{label}, {count} cliente',
      other: '{label}, {count} clientes',
    },
  },
})

export const financeClientMoneyParts = defineCollectionParts<
  typeof financeClientMoneyView,
  FinancePartsOptions
>(financeClientMoneyView, {
  cells: {
    title: FinanceTitleCell,
    balance: (cell) => (
      <FinanceAmountField
        cell={cell}
        cents={cell.record.balanceCents}
        label={cell.labels.columns.balance}
      />
    ),
  },
  icons: financeIcons,
  slots: { toolbarEnd: FinanceExportButton },
  options: financeDefaultOptions,
})
