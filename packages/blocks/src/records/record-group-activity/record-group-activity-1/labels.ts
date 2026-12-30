import { defaultRecordGroupActivityLabels } from '../../shared/record-group/record-group-activity-labels'
import type { RecordGroupActivity1Labels } from './types'

export const defaultRecordGroupActivity1Labels: RecordGroupActivity1Labels = {
  ...defaultRecordGroupActivityLabels,
  errorDescription: 'Try again in a moment.',
  errorTitle: 'Could not load the activity',
  retry: 'Try again',
}
