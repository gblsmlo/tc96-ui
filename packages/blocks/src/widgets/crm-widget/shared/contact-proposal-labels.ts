import { defaultWidgetLoadLabels } from '../../shared/labels'
import type { ContactProposalLabels } from './types'

export const defaultContactProposalLabels: ContactProposalLabels = {
  ...defaultWidgetLoadLabels,
  action: 'Send proposal',
  errorTitle: 'Could not load the contact',
  items: 'Deals',
  loading: 'Loading contact',
  stats: 'Summary',
}
