import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import {
  financeStateLabels,
  financeTerms,
  financeTexts,
} from '../shared/finance-labels'
import { savingsGoalStates } from './goal-values'
import type { SavingsGoalRow } from './types'

const columnLabels = {
  date: financeTerms.date,
  left: 'Left',
  monthly: 'Each month',
  owner: financeTerms.owner,
  saved: 'Saved',
  state: financeTerms.status,
  title: 'Goal',
}

export const finance11Definition = defineCollection({
  key: 'finance-goals',
  record: {
    type: collectionType<SavingsGoalRow>(),
    key: 'id',
    label: 'title',
    openWhen: { canOpen: true },
  },
  layouts: {
    gallery: {
      columns: 3,
      loading: {
        action: true,
        density: 'medium',
        descriptionLines: 3,
        eyebrow: false,
        footerSeparator: false,
      },
    },
    datatable: true,
  },
  columns: [
    { id: 'title', sort: 'title', size: 240, loading: 'title' },
    { id: 'saved', size: 280 },
    { id: 'left', sort: 'left', size: 150, hideable: true, icon: 'amount' },
    {
      id: 'monthly',
      sort: 'monthly',
      size: 150,
      hideable: true,
      icon: 'amount',
    },
    { id: 'date', sort: 'date', size: 190, hideable: true, icon: 'date' },
    {
      id: 'state',
      size: 150,
      hideable: true,
      icon: 'status',
      loading: 'badge',
    },
    {
      id: 'owner',
      size: 190,
      hideable: true,
      icon: 'person',
      loading: 'avatar',
    },
  ],
  sorts: ['date', 'left', 'monthly', 'title'],
  filters: {
    state: { options: savingsGoalStates, multiple: true, icon: 'status' },
    owner: { options: 'owners', icon: 'person' },
  },
  actions: {
    contribute: {
      on: 'row',
      icon: 'contribute',
      when: { canEdit: true, reached: false },
    },
    edit: { on: 'row', icon: 'edit', when: { canEdit: true } },
    pause: {
      on: 'row',
      icon: 'pause',
      when: { canEdit: true, paused: false, reached: false },
    },
    resume: {
      on: 'row',
      icon: 'resume',
      when: { canEdit: true, paused: true },
    },
    archive: {
      on: 'row',
      icon: 'archive',
      tone: 'destructive',
      when: { canEdit: true },
    },
  },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  defaults: { pageSize: 20 },
  labels: {
    columns: columnLabels,
    sorts: {
      date: columnLabels.date,
      left: columnLabels.left,
      monthly: columnLabels.monthly,
      title: columnLabels.title,
    },
    filters: { state: financeTerms.status, owner: financeTerms.owner },
    options: {
      state: {
        late: 'Behind',
        on_time: 'On track',
        paused: financeStateLabels.paused,
        reached: 'Reached',
      },
    },
    anyValue: { owner: 'All' },
    actions: {
      archive: 'Archive',
      contribute: 'Contribute',
      edit: 'Edit',
      pause: 'Pause',
      resume: 'Resume',
    },
  },
  texts: {
    ...financeTexts,
    create: 'New goal',
    empty: 'No goals yet.',
    emptyFiltered: 'No goals match these filters.',
    errorTitle: 'Could not load the goals',
    loading: 'Loading goals',
    pagination: 'Goals pagination',
    savedOf: '{saved} of {target}',
    title: 'Goals',
    toolbar: 'Goal controls',
    unassigned: financeTerms.unassigned,
  },
})
