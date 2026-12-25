import { defaultWidgetLoadLabels } from '../../shared/labels'
import type { DeliveryWidget1Labels } from './types'

export const defaultDeliveryWidget1Labels: DeliveryWidget1Labels = {
  ...defaultWidgetLoadLabels,
  address: 'Address',
  duration: 'Delivery time',
  errorTitle: 'Could not load the delivery',
  loading: 'Loading delivery',
  more: 'More delivery actions',
  notes: 'Delivery notes',
  title: 'Delivery details',
  tracking: 'Tracking',
}
