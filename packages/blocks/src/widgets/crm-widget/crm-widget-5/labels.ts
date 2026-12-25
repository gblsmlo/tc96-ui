import { defaultWidgetLoadLabels } from '../../shared/labels'
import type { CrmWidget5Labels } from './types'

export const defaultCrmWidget5Labels: CrmWidget5Labels = {
  ...defaultWidgetLoadLabels,
  action: 'Send proposal',
  errorTitle: 'Could not load the contact',
  items: 'Deals',
  loading: 'Loading contact',
  stats: 'Summary',
}
