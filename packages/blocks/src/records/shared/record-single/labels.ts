import { defaultRecordGroupActivityLabels } from '../record-group/record-group-activity-labels'
import type { RecordSingleHeadingLabels, RecordSingleLabels } from './types'

export const defaultRecordSingleLabels: RecordSingleLabels = {
  ...defaultRecordGroupActivityLabels,
  attention: 'Now',
  attentionCount: (count) => `${count} pending`,
  errorDescription: 'Try again in a moment.',
  errorTitle: 'Could not load the record',
  loading: 'Loading record',
  notes: 'Notes',
  notesPlaceholder: "Write about this record, or type '/' for blocks",
  properties: 'Properties',
  retry: 'Try again',
  viewAll: 'View all',
}

export const defaultRecordSingleHeadingLabels: RecordSingleHeadingLabels = {
  ...defaultRecordSingleLabels,
  moreActions: 'More actions',
}
