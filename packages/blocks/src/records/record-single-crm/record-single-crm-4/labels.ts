import { defaultCrmRecordLabels } from '../shared/labels'
import type { RecordSingleCrm4Labels } from './types'

export const defaultRecordSingleCrm4Labels: RecordSingleCrm4Labels = {
  ...defaultCrmRecordLabels,
  noNextStep: 'No next step: create one',
}
