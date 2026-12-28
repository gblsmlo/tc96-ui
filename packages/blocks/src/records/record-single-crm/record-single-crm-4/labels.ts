import { defaultRecordSingleHeadingLabels } from '../../shared/record-single/labels'
import type { RecordSingleCrm4Labels } from './types'

export const defaultRecordSingleCrm4Labels: RecordSingleCrm4Labels = {
  ...defaultRecordSingleHeadingLabels,
  noNextStep: 'No next step: create one',
}
