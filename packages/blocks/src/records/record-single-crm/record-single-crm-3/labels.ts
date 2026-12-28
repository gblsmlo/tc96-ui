import { defaultRecordSingleHeadingLabels } from '../../shared/record-single/labels'
import type { RecordSingleCrm3Labels } from './types'

export const defaultRecordSingleCrm3Labels: RecordSingleCrm3Labels = {
  ...defaultRecordSingleHeadingLabels,
  newCompany: 'New company',
  openWebsite: (name) => `Open the website of ${name}`,
}
