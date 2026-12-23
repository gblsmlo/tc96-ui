import { defaultCardLoadLabels } from '../shared/labels'
import type { Card5Labels } from './types'

export const defaultCard5Labels: Card5Labels = {
  ...defaultCardLoadLabels,
  errorTitle: 'Could not load the shortcuts',
  loading: 'Loading shortcuts',
  emptyDescription: 'The shortcuts available to you appear here.',
  emptyTitle: 'No shortcuts available',
  title: 'Quick shortcuts',
}
