import { defaultWidgetLoadLabels } from '../../shared/labels'
import type { DeliveryLabels } from './types'

export const defaultDeliveryLabels: DeliveryLabels = {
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
