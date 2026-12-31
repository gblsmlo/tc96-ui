import { defaultRecordSingleLabels } from '../../shared/record-single/labels'
import type { RecordSingleContact1Labels } from './types'

export const defaultRecordSingleContact1Labels: RecordSingleContact1Labels = {
  ...defaultRecordSingleLabels,
  notesPlaceholder: "Write about this person, or type '/' for blocks",
  openCompany: (name) => `Open ${name}`,
  title: 'Title',
}
