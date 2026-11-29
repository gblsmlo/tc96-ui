import { enVocabularyLabels, propertyLabels } from '@tc96/ui/lib/vocabulary'
import { mergeRecordPreviewLabels } from '../shared/merge-labels'
import type {
  RecordPreview2Labels,
  RecordPreview2LabelsOverride,
} from './types'

export const defaultRecordPreview2Labels: RecordPreview2Labels = {
  close: 'Close',
  copyId: 'Copy ID',
  date: {},
  expand: 'Expand',
  fallbackTitle: 'Task',
  fields: {
    assignee: 'Assignee',
    createdAt: enVocabularyLabels.property.createdAt,
    createdBy: 'Created by',
    due: enVocabularyLabels.property.dueDate,
    id: 'ID',
    priority: enVocabularyLabels.property.priority,
    reminders: 'Reminders',
    repeat: 'Repeat',
    schedule: 'Date',
    status: propertyLabels.status,
    tags: propertyLabels.tags,
    type: 'Type',
    updatedAt: 'Updated',
    visibility: 'Visibility',
  },
  groups: {
    properties: enVocabularyLabels.viewSettings.properties,
    record: 'Record',
    schedule: 'Schedule',
  },
  noAssignee: 'No assignee',
  noCreator: 'No author',
  reminderCount: (count) => {
    if (count === 0) return 'No reminders'
    return count === 1 ? '1 reminder' : `${count} reminders`
  },
  schedule: {},
  select: {},
  status: {
    errorDescription: 'Close the details and try again.',
    errorTitle: 'The task could not be loaded',
    loading: 'Loading the task',
    notFoundDescription:
      'It may have been deleted or you may no longer have access.',
    notFoundTitle: 'Task not found',
    retry: 'Try again',
  },
  tagPicker: {},
  tagsPlaceholder: 'Add a tag',
  visibilityPlaceholder: 'No visibility',
}

export function resolveRecordPreview2Labels(
  labels?: RecordPreview2LabelsOverride,
): RecordPreview2Labels {
  return mergeRecordPreviewLabels(defaultRecordPreview2Labels, labels, [
    'fields',
    'groups',
    'status',
  ])
}
