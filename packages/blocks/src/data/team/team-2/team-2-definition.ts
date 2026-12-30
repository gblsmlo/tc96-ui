import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import type { TeamWorkload, WorkloadLevel } from './types'

export const workloadLevels: readonly WorkloadLevel[] = [
  'over',
  'balanced',
  'free',
]

const columnLabels = {
  member: 'Person',
  load: 'This week',
  weeks: 'Next weeks',
  unestimated: 'No estimate',
}

export const team2Definition = defineCollection({
  key: 'team-workload',
  record: { type: collectionType<TeamWorkload>(), key: 'id', label: 'name' },
  layouts: { datatable: true },
  columns: [
    { id: 'member', sort: 'member', size: 260, loading: 'avatar' },
    { id: 'load', sort: 'load', size: 220, loading: 'text' },
    { id: 'weeks', size: 280, hideable: true, loading: 'text' },
    { id: 'unestimated', size: 130, hideable: true, loading: 'text' },
  ],
  sorts: ['load', 'member'],
  filters: { load: { options: workloadLevels } },
  actions: {
    moveWork: { on: 'row' },
    estimate: { on: 'row' },
    editCapacity: { on: 'row' },
  },
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  defaults: { pageSize: 20, sort: { id: 'load', direction: 'desc' } },
  labels: {
    columns: columnLabels,
    sorts: { load: columnLabels.load, member: columnLabels.member },
    filters: { load: 'Load' },
    options: {
      load: { balanced: 'Balanced', free: 'Has room', over: 'Over capacity' },
    },
    anyValue: { load: 'All' },
    actions: {
      moveWork: 'Move work to someone',
      estimate: 'Estimate tasks',
      editCapacity: 'Change capacity',
    },
  },
  texts: {
    empty: 'No one in this team yet.',
    emptyFiltered: 'No one matches these filters.',
    errorTitle: 'Could not load the workload',
    hours: '{planned} of {capacity}h',
    loading: 'Loading the workload',
    over: '{hours}h over',
    pagination: 'People pagination',
    room: '{hours}h free',
    title: 'Team workload',
    toolbar: 'Workload controls',
    week: '{week}: {planned} of {capacity} hours',
  },
})
