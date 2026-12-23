import { defaultListLoadLabels } from '../shared/labels'
import type { List4Labels } from './types'

export const defaultList4Labels: List4Labels = {
  ...defaultListLoadLabels,
  errorTitle: 'Could not load the integrations',
  loading: 'Loading integrations',
  connect: 'Connect',
  connectTo: (name) => `Connect ${name}`,
  connected: 'Connected',
  emptyDescription: 'No integrations available right now.',
  emptyTitle: 'No integrations',
  title: 'Integrations',
}
