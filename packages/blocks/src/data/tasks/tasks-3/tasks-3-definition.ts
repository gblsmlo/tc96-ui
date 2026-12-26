import { priorityLabels, propertyLabels } from '@tc96/core/vocabulary'
import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import type { TaskProposal, UnassignedTask } from './types'

const columnLabels = {
  task: 'Task',
  priority: propertyLabels.priority,
  due: 'Due date',
  estimate: 'Estimate',
  candidates: 'Who could take it',
}

const priorities = ['urgent', 'high', 'medium', 'low'] as const

export const tasks3Definition = defineCollection({
  key: 'unassigned-tasks',
  record: { type: collectionType<UnassignedTask>(), key: 'id', label: 'title' },
  layouts: { datatable: true },
  columns: [
    { id: 'task', size: 300, loading: 'title' },
    {
      id: 'priority',
      size: 120,
      hideable: true,
      icon: 'priority',
      loading: 'badge',
    },
    { id: 'due', size: 130, hideable: true, icon: 'due' },
    { id: 'estimate', size: 140, hideable: true, loading: 'text' },
    { id: 'candidates', size: 460, loading: 'avatar' },
  ],
  sorts: ['due', 'priority', 'task'],
  filters: {
    priority: { options: priorities, icon: 'priority' },
    project: { options: 'projects', icon: 'project' },
  },
  actions: {
    chooseOther: { on: 'row' },
    postpone: { on: 'row' },
  },
  events: {
    propose: collectionType<TaskProposal>(),
    withdraw: collectionType<TaskProposal>(),
  },
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  defaults: { pageSize: 20, sort: { id: 'due', direction: 'asc' } },
  labels: {
    columns: columnLabels,
    sorts: {
      due: columnLabels.due,
      priority: columnLabels.priority,
      task: columnLabels.task,
    },
    filters: {
      priority: columnLabels.priority,
      project: propertyLabels.project,
    },
    options: {
      priority: {
        urgent: priorityLabels.urgent,
        high: priorityLabels.high,
        medium: priorityLabels.medium,
        low: priorityLabels.low,
      },
    },
    anyValue: { priority: 'All', project: 'All' },
    actions: {
      chooseOther: 'Choose someone else',
      postpone: 'Leave for later',
    },
  },
  texts: {
    empty: 'Every task has someone on it.',
    emptyFiltered: 'No tasks match these filters.',
    errorTitle: 'Could not load the tasks',
    loading: 'Loading tasks',
    load: '{percent} busy',
    noCandidates: 'No one with room for it',
    noDue: 'No due date',
    noEstimate: 'No estimate',
    pagination: 'Tasks pagination',
    propose: 'Propose {task} to {name}: {reason}, {load}',
    proposed: 'Proposed to {name}',
    title: 'Tasks with no one on them',
    toolbar: 'Task controls',
    withdraw: 'Withdraw',
  },
})
