import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import { financeTexts } from '../shared/finance-labels'
import type { InvestmentHolding, InvestmentHoldingRow } from './types'

/** The sides of a trade the create menu offers; `create` reports the one picked. */
export const investmentTradeSides = ['buy', 'sell'] as const

/** The holding with the boolean the row action reads, where an absent one means no. */
export const investmentHoldingRowOf = (
  holding: InvestmentHolding,
): InvestmentHoldingRow => ({
  ...holding,
  canRecordIncome: holding.canRecordIncome === true,
})

const columnLabels = {
  averagePrice: 'Average price',
  price: 'Price now',
  quantity: 'Quantity',
  return: 'Return',
  share: 'Share of the portfolio',
  title: 'Asset',
  value: 'Value now',
}

export const finance12Definition = defineCollection({
  key: 'finance-investment-holdings',
  record: {
    type: collectionType<InvestmentHoldingRow>(),
    key: 'id',
    label: 'title',
  },
  layouts: { datatable: true },
  columns: [
    { id: 'title', sort: 'title', size: 260, loading: 'title' },
    { id: 'quantity', size: 130, hideable: true },
    { id: 'averagePrice', size: 150, hideable: true, icon: 'amount' },
    { id: 'price', size: 150, hideable: true, icon: 'amount' },
    { id: 'value', sort: 'value', size: 160, icon: 'amount' },
    { id: 'return', sort: 'return', size: 210, hideable: true },
    { id: 'share', sort: 'share', size: 150, hideable: true },
  ],
  sorts: ['title', 'value', 'return', 'share'],
  groupings: { class: { field: 'classId', options: 'classes' } },
  actions: {
    income: { on: 'row', icon: 'income', when: { canRecordIncome: true } },
  },
  events: { export: collectionType<null>() },
  create: { options: investmentTradeSides },
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  defaults: {
    groupBy: 'class',
    pageSize: 20,
    sort: { id: 'value', direction: 'desc' },
  },
  labels: {
    columns: columnLabels,
    sorts: {
      return: columnLabels.return,
      share: columnLabels.share,
      title: columnLabels.title,
      value: columnLabels.value,
    },
    groupings: { class: 'Class' },
    actions: { income: 'Record income' },
    create: { buy: 'Buy', sell: 'Sell' },
  },
  texts: {
    ...financeTexts,
    create: 'New trade',
    empty: 'No assets in this portfolio yet.',
    emptyFiltered: 'No assets match these filters.',
    emptyGroup: 'No assets in this class.',
    errorTitle: 'Could not load the portfolio',
    gain: 'Gain',
    loading: 'Loading the portfolio',
    loss: 'Loss',
    noReturn: 'No change',
    pagination: 'Holdings pagination',
    title: 'Investment holdings',
    toolbar: 'Holding controls',
  },
})
