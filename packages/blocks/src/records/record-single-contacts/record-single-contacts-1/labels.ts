import { defaultRecordSingleLabels } from '../../shared/record-single/labels'
import type { RecordSingleContacts1Labels } from './types'

export const defaultRecordSingleContacts1Labels: RecordSingleContacts1Labels = {
  ...defaultRecordSingleLabels,
  openCompany: (name) => `Open ${name}`,
  title: 'Title',
}
