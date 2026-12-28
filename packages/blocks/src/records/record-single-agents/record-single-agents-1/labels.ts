import { defaultRecordSingleHeadingLabels } from '../../shared/record-single/labels'
import type { RecordSingleAgents1Labels } from './types'

export const defaultRecordSingleAgents1Labels: RecordSingleAgents1Labels = {
  ...defaultRecordSingleHeadingLabels,
  edit: 'Edit',
  errorTitle: 'Could not load the agent',
  loading: 'Loading agent',
  openRun: 'Open run',
  runStarted: 'started',
  startConversation: 'Start conversation',
}
