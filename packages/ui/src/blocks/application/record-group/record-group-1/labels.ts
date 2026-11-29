import type { RecordGroup1Labels, RecordGroup1LabelsOverride } from './types'

export const defaultRecordGroup1Labels: RecordGroup1Labels = {
  date: {},
  fields: {
    due: 'Due date',
    reminders: 'Reminders',
    repeat: 'Repeat',
    start: 'Start',
  },
  reminderCount: (count) => {
    if (count === 0) return 'No reminders'
    return count === 1 ? '1 reminder' : `${count} reminders`
  },
  schedule: {},
  select: {},
  tagPicker: {},
  title: 'Schedule',
}

export function resolveRecordGroup1Labels(
  labels?: RecordGroup1LabelsOverride,
): RecordGroup1Labels {
  return {
    ...defaultRecordGroup1Labels,
    ...labels,
    fields: { ...defaultRecordGroup1Labels.fields, ...labels?.fields },
  }
}
