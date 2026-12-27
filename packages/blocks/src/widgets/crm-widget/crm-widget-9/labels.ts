import { stateLabels } from '@tc96/primitives/lib/vocabulary'
import { defaultWidgetLoadLabels } from '../../shared/labels'
import type { CrmWidget9Labels } from './types'

export const defaultCrmWidget9Labels: CrmWidget9Labels = {
  ...defaultWidgetLoadLabels,
  advance: (stage) => `Move to ${stage}`,
  empty: 'No stage in this pipeline',
  errorTitle: 'Could not load the progress',
  loading: 'Loading the progress',
  lost: stateLabels.lost,
  position: (index, total) => `Stage ${index} of ${total}`,
  stages: 'Stages',
  win: 'Mark as won',
  won: stateLabels.won,
}
