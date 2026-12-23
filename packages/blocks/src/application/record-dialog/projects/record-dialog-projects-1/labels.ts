import {
  priorityLabels,
  propertyLabels,
  statusLabels,
} from '@tc96/primitives/lib/vocabulary'
import type { RecordDialogProjects1Labels } from './types'

export const defaultRecordDialogProjects1Labels: RecordDialogProjects1Labels = {
  cancel: 'Cancel',
  createMore: 'Create more',
  date: { clear: 'Clear date', fallback: 'No date' },
  description: 'Description',
  descriptionPlaceholder: 'Add description...',
  lead: propertyLabels.owner,
  moreProperties: 'More properties',
  openAsPage: 'Open as page',
  priority: propertyLabels.priority,
  priorityHigh: priorityLabels.high,
  priorityLow: priorityLabels.low,
  priorityMedium: priorityLabels.medium,
  priorityNone: priorityLabels.none,
  priorityUrgent: priorityLabels.urgent,
  repos: 'Repositories',
  saveFailed: 'Could not save.',
  startDate: 'Start date',
  status: propertyLabels.status,
  statusBacklog: statusLabels.backlog,
  statusCanceled: statusLabels.canceled,
  statusCompleted: statusLabels.done,
  statusInProgress: statusLabels['in-progress'],
  statusPlanned: statusLabels.todo,
  submit: 'Create project',
  submitting: 'Creating',
  targetDate: 'Target date',
  title: 'Title',
  titleAncestor: 'Projects',
  titleLabel: 'Project title',
  titlePlaceholder: 'Project title',
  titleText: 'New project',
}

export function resolveRecordDialogProjects1Labels(
  labels: Partial<RecordDialogProjects1Labels> | undefined,
): RecordDialogProjects1Labels {
  const base = defaultRecordDialogProjects1Labels
  return { ...base, ...labels, date: { ...base.date, ...labels?.date } }
}
