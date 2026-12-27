import { defaultCrmRecordLabels } from '../shared/labels'
import type { RecordSingleCrm3Labels } from './types'

export const defaultRecordSingleCrm3Labels: RecordSingleCrm3Labels = {
  ...defaultCrmRecordLabels,
  newCompany: 'New company',
  openWebsite: (name) => `Open the website of ${name}`,
}
