import { defaultRecordSingleLabels } from '../../shared/record-single/labels'
import type { CrmRecordLabels } from './types'

export const defaultCrmRecordLabels: CrmRecordLabels = {
  ...defaultRecordSingleLabels,
  moreActions: 'More actions',
}
