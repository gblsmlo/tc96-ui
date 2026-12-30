import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import { financeTerms, financeTexts } from '../shared/finance-labels'
import type { BudgetRow } from './types'

const columnLabels = {
  left: 'Left',
  planned: 'Planned',
  spent: 'Spent',
  title: financeTerms.category,
  used: 'Used',
}

export const finance10Definition = defineCollection({
  key: 'finance-budget',
  record: {
    type: collectionType<BudgetRow>(),
    key: 'id',
    label: 'title',
    openWhen: { canOpen: true },
  },
  layouts: { datatable: true },
  columns: [
    { id: 'title', sort: 'title', size: 260, loading: 'title' },
    { id: 'planned', sort: 'planned', size: 170, icon: 'amount' },
    { id: 'spent', sort: 'spent', size: 150, hideable: true, icon: 'amount' },
    { id: 'left', sort: 'left', size: 170, hideable: true, icon: 'amount' },
    { id: 'used', sort: 'used', size: 280, hideable: true },
  ],
  sorts: ['title', 'planned', 'spent', 'left', 'used'],
  edits: ['plannedCents'],
  events: {
    copyPrevious: collectionType<null>(),
    discard: collectionType<null>(),
    save: collectionType<null>(),
  },
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  defaults: { pageSize: 20 },
  labels: {
    columns: columnLabels,
    sorts: columnLabels,
  },
  texts: {
    ...financeTexts,
    allSaved: 'All changes saved',
    changed: 'Changed',
    copyPrevious: 'Copy last month',
    discard: 'Discard',
    empty: 'No budget for this month.',
    emptyFiltered: 'No categories match these filters.',
    errorTitle: 'Could not load the budget',
    leftOf: '{amount} left',
    loading: 'Loading the budget',
    overBy: '{amount} over',
    pagination: 'Budget pagination',
    plannedInvalid: 'Enter a valid amount.',
    save: 'Save changes',
    states: {
      over: 'Over the budget',
      warning: 'Near the limit',
      within: 'Within the budget',
    },
    title: 'Budget',
    toolbar: 'Budget controls',
    unsavedChanges: {
      one: '{count} unsaved change',
      other: '{count} unsaved changes',
    },
    usedShare: '{share} used',
  },
})
