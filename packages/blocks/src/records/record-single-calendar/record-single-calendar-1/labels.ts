import { defaultRecordSingleHeadingLabels } from '../../shared/record-single/labels'
import type { RecordSingleCalendar1Labels } from './types'

export const defaultRecordSingleCalendar1Labels: RecordSingleCalendar1Labels = {
  ...defaultRecordSingleHeadingLabels,
  description: 'Description',
  descriptionPlaceholder: 'Add a description',
  title: 'Title',
}
