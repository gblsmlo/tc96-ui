import { defaultCardLoadLabels } from '../shared/labels'
import type { Card9Labels } from './types'

export const defaultCard9Labels: Card9Labels = {
  ...defaultCardLoadLabels,
  address: 'Address',
  duration: 'Delivery time',
  errorTitle: 'Could not load the delivery',
  loading: 'Loading delivery',
  more: 'More delivery actions',
  notes: 'Delivery notes',
  title: 'Delivery details',
  tracking: 'Tracking',
}
