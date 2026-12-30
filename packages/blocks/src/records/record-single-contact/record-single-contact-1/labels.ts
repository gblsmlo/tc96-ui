import { defaultRecordSingleLabels } from '../../shared/record-single/labels'
import type { RecordSingleContact1Labels } from './types'

export const defaultRecordSingleContact1Labels: RecordSingleContact1Labels = {
  ...defaultRecordSingleLabels,
  openCompany: (name) => `Open ${name}`,
  title: 'Title',
}
