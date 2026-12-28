import { defaultRecordSingleLabels } from '../../shared/record-single/labels'
import type { RecordSingleLegal1Labels } from './types'

export const defaultRecordSingleLegal1Labels: RecordSingleLegal1Labels = {
  ...defaultRecordSingleLabels,
  cancelPublication: 'Cancel',
  closePublication: 'Close',
  decisions: {
    deadline: 'Create deadline',
    hearing: 'Schedule hearing',
    history: 'History only',
    task: 'Create task',
  },
  publication: 'Publication',
}
