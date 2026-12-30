import { defaultRecordSingleHeadingLabels } from '../../shared/record-single/labels'
import type { RecordSingleAgent1Labels } from './types'

export const defaultRecordSingleAgent1Labels: RecordSingleAgent1Labels = {
  ...defaultRecordSingleHeadingLabels,
  edit: 'Edit',
  errorTitle: 'Could not load the agent',
  loading: 'Loading agent',
  openRun: 'Open run',
  runStarted: 'started',
  startConversation: 'Start conversation',
}
