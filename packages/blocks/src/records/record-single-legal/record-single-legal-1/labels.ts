import { defaultRecordSingleLabels } from '../../shared/record-single/labels'
import type { RecordSingleLegal1Labels } from './types'

export const defaultRecordSingleLegal1Labels: RecordSingleLegal1Labels = {
  ...defaultRecordSingleLabels,
  closePublication: 'Close',
  decide: 'Decide',
  decision: 'Decide',
  decisions: {
    deadline: 'Create deadline',
    hearing: 'Schedule hearing',
    history: 'History only',
    task: 'Create task',
  },
  publicationText: 'Full text',
  read: 'Read',
  reading: 'Reading',
}
