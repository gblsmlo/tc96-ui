import { defaultCardLoadLabels } from '../shared/labels'
import type { Card1Labels } from './types'

export const defaultCard1Labels: Card1Labels = {
  ...defaultCardLoadLabels,
  errorTitle: 'Could not load the details',
  loading: 'Loading details',
  title: 'Details',
}
