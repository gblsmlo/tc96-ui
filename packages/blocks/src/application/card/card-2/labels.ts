import { defaultCardLoadLabels } from '../shared/labels'
import type { Card2Labels } from './types'

export const defaultCard2Labels: Card2Labels = {
  ...defaultCardLoadLabels,
  errorTitle: 'Could not load the integrations',
  loading: 'Loading integrations',
  connect: 'Connect',
  connectTo: (name) => `Connect ${name}`,
  connected: 'Connected',
  title: 'Integrations',
}
